import React, { useState, useEffect } from 'react';

const responseData = [
  {
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
    image: "https://picsum.photos/500?random=1",
  },
  {
    userId: 1,
    id: 2,
    title: "qui est esse",
    body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
    image: "https://picsum.photos/500?random=2",
  },
  {
    userId: 1,
    id: 3,
    title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
    body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
    image: "https://picsum.photos/500?random=3",
  },
  {
    userId: 1,
    id: 4,
    title: "eum et est occaecati",
    body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
    image: "https://picsum.photos/500?random=4",
  }
];

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Warning! Nilai angka saat ini adalah ${count}, angka ini habis dibagi 10!`);
    }
  }, [count]);

  const handleIncrement = () => setCount(prev => prev + 1);
  const handleDecrement = () => setCount(prev => prev - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      
      <nav className="flex justify-between items-center bg-orange-600 text-white p-4 shadow-md">
        <div className="text-xl font-bold tracking-wide">
          Tubagus Dafa Izza Fariz
        </div>
        <ul className="flex space-x-6 font-medium">
          <li className="hover:text-orange-200 cursor-pointer transition-colors">Home</li>
          <li className="hover:text-orange-200 cursor-pointer transition-colors">Profile</li>
          <li className="hover:text-orange-200 cursor-pointer transition-colors">Contact</li>
        </ul>
      </nav>

      <main className="max-w-7xl mx-auto mt-8 px-4">
        
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10 text-center">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Counter Demo</h1>
          <div className="text-5xl font-mono mb-8 text-orange-600">
            {count}
          </div>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={handleDecrement}
              className="bg-red-100 text-red-700 px-6 py-2 rounded-2xl font-bold hover:bg-red-200 transition-colors"
            >
              -
            </button>
            <button 
              onClick={handleReset}
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-2xl font-bold hover:bg-gray-300 transition-colors"
            >
              Reset
            </button>
            <button 
              onClick={handleIncrement}
              className="bg-green-100 text-green-700 px-6 py-2 rounded-2xl font-bold hover:bg-green-200 transition-colors"
            >
              +
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Coba: Naikkan angka hingga kelipatan 10 untuk memicu alert.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
            Posts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {responseData.map((item) => (
              <div 
                key={item.id} 
                className="bg-white shadow-sm border border-gray-200 overflow-hidden flex flex-col rounded-lg"
              >
                <img 
                  src={item.image} 
                  alt={`Cover for ${item.title}`} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-4 mt-auto">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}