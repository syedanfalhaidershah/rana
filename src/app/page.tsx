import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <section>
      {/* Banner */}
      <div className="relative w-full h-[400px]">
        <Image
          src="/anfal.jpg"
          alt="Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Welcome to My New Website
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto p-8 text-center">
        <p className="text-lg text-gray-700">
          This is a simple Next.js application with a banner image and some
          centered text. You can customize this template to fit your needs.
        </p>
      </div>
    </section>
  );
};

export default Home;
