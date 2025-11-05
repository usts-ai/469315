import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';

const HomePage: React.FC = () => {
  const experiences = [
    {
      title: 'Plages Paradisiaques',
      description: 'D?tendez-vous sur les plus belles plages de sable blanc des Cara?bes',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      icon: '???',
      color: 'from-[#40E0D0] to-[#00BFFF]'
    },
    {
      title: 'Cascades Tropicales',
      description: 'Explorez les cascades majestueuses au c?ur de la for?t tropicale',
      image: 'https://images.unsplash.com/photo-1520208422220-d12a3c588e6c?w=800&q=80',
      icon: '??',
      color: 'from-[#00BFFF] to-[#1E90FF]'
    },
    {
      title: 'Sites Historiques',
      description: 'Voyagez dans le temps et d?couvrez le patrimoine culturel guadeloup?en',
      image: 'https://images.unsplash.com/photo-1544786219-b227b69d8edc?w=800&q=80',
      icon: '???',
      color: 'from-[#1E90FF] to-[#4169E1]'
    },
    {
      title: 'Distilleries de Rhum',
      description: 'Immergez-vous dans l\'art traditionnel de la fabrication du rhum',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
      icon: '??',
      color: 'from-[#DEB887] to-[#D2691E]'
    },
    {
      title: 'Jardins Botaniques',
      description: 'D?couvrez la flore exotique dans des jardins luxuriants',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80',
      icon: '??',
      color: 'from-[#66BB6A] to-[#43A047]'
    },
    {
      title: 'Fonds Marins',
      description: 'Plongez dans les eaux cristallines et admirez la vie sous-marine',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      icon: '??',
      color: 'from-[#00CED1] to-[#008B8B]'
    }
  ];

  const features = [
    {
      title: 'Exp?rience 360?',
      description: 'Vid?os immersives ? 360 degr?s pour une exp?rience totale',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    },
    {
      title: 'Compatible VR',
      description: 'Fonctionne avec tous les casques de r?alit? virtuelle du march?',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Navigation Intuitive',
      description: 'Interface simple et fluide pour une exploration facile',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Haute Qualit?',
      description: 'Vid?os en ultra haute d?finition pour un r?alisme maximal',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    }
  ];

  const testimonials = [
    {
      name: 'Marie Dupont',
      role: 'Touriste',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      text: 'Une exp?rience incroyable ! J\'ai pu d?couvrir la Guadeloupe avant mon voyage. C\'est comme si j\'y ?tais d?j?.'
    },
    {
      name: 'Jean-Claude Martin',
      role: 'Guide touristique',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      text: 'Un outil formidable pour pr?senter les merveilles de notre ?le. Mes clients adorent l\'exp?rience immersive.'
    },
    {
      name: 'Sophie Laurent',
      role: 'Voyageuse',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      text: 'La qualit? des vid?os est exceptionnelle. On se croirait vraiment sur place. Bravo pour cette innovation !'
    }
  ];

  return (
    <div className="bg-white">
      <Header />
      <Hero />

      <section id="experiences" className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 lg:mb-16"
          >
            <span className="text-[#40E0D0] font-semibold text-sm lg:text-base uppercase tracking-wider">
              Nos Exp?riences
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#002D62] mt-4 mb-6">
              Explorez la Guadeloupe en VR
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              D?couvrez nos destinations les plus populaires ? travers des exp?riences immersives uniques
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-4xl mb-3">{exp.icon}</div>
                  <h3 className="text-xl lg:text-2xl font-bold mb-2">{exp.title}</h3>
                  <p className="text-gray-200 text-sm lg:text-base">{exp.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-4 bg-gradient-to-r ${exp.color} px-6 py-2 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  >
                    D?couvrir ?
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#002D62] to-[#005a8f] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#40E0D0] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00BFFF] rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 lg:mb-16"
          >
            <span className="text-[#40E0D0] font-semibold text-sm lg:text-base uppercase tracking-wider">
              Technologie
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold mt-4 mb-6">
              Une exp?rience immersive de pointe
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Notre plateforme utilise les derni?res technologies VR pour vous offrir la meilleure exp?rience possible
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 lg:p-8 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="text-[#40E0D0] mb-4 flex justify-center"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="apropos" className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#40E0D0] font-semibold text-sm lg:text-base uppercase tracking-wider">
                ? propos
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-[#002D62] mt-4 mb-6">
                Voyagez sans bouger de chez vous
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                ImmersiTour r?volutionne la d?couverte touristique en proposant des exp?riences virtuelles immersives de la Guadeloupe. Notre technologie de pointe permet ? chacun de voyager ? travers les paysages paradisiaques de l'?le carib?enne.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Que vous pr?pariez votre voyage, que vous souhaitiez revivre vos souvenirs ou simplement d?couvrir la beaut? de la Guadeloupe, notre plateforme vous offre une exp?rience unique et accessible ? tous.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(64, 224, 208, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg"
              >
                Commencer l'aventure
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                animate={{
                  y: [0, -15, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
                  alt="VR Experience"
                  className="w-full h-auto"
                />
              </motion.div>
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#40E0D0] rounded-full filter blur-3xl -z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 lg:mb-16"
          >
            <span className="text-[#40E0D0] font-semibold text-sm lg:text-base uppercase tracking-wider">
              T?moignages
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#002D62] mt-4 mb-6">
              Ce que disent nos utilisateurs
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-[#002D62]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 lg:py-24 bg-gradient-to-br from-[#002D62] to-[#005a8f] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#40E0D0] rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Pr?t ? vivre l'exp?rience ?
            </h2>
            <p className="text-xl text-gray-300 mb-8 lg:mb-12">
              Rejoignez des milliers de voyageurs virtuels et d?couvrez la Guadeloupe comme jamais auparavant
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(64, 224, 208, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white px-12 py-5 rounded-full font-bold text-xl shadow-2xl inline-flex items-center space-x-3"
            >
              <span>Commencer maintenant</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
