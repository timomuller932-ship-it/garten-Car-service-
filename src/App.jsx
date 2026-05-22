export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <section className="bg-green-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Timo Müller – Garten & Auto Service
            </h1>

            <p className="text-xl mb-8 text-green-100">
              Professionelle Gartenpflege und zuverlässiger Auto-Service in Nürnberg.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="tel:017621600582"
                className="bg-white text-green-700 px-6 py-3 rounded-2xl font-semibold shadow-lg"
              >
                Jetzt anrufen
              </a>

              <a
                href="mailto:timomuller932@gmail.com"
                className="border border-white px-6 py-3 rounded-2xl font-semibold"
              >
                Angebot anfragen
              </a>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4">Unsere Leistungen</h2>

            <ul className="space-y-3 text-lg">
              <li>✔ Gartenpflege & Rasenmähen</li>
              <li>✔ Hecken schneiden</li>
              <li>✔ Gartenreinigung</li>
              <li>✔ Auto Reparatur & Wartung</li>
              <li>✔ Reifenwechsel & Ölservice</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Unsere Services</h2>
            <p className="text-gray-600 text-lg">
              Schnell, zuverlässig und fair.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold mb-4">Garten Service</h3>

              <ul className="space-y-2 text-gray-700">
                <li>• Rasenmähen</li>
                <li>• Hecken schneiden</li>
                <li>• Gartenreinigung</li>
                <li>• Unkraut entfernen</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-2xl font-bold mb-4">Auto Service</h3>

              <ul className="space-y-2 text-gray-700">
                <li>• Ölwechsel</li>
                <li>• Reifenservice</li>
                <li>• Bremsenprüfung</li>
                <li>• Kleine Reparaturen</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Kontakt</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-2xl p-6">
              <div className="text-3xl mb-3">📞</div>
              <p>0176 21600582</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6">
              <div className="text-3xl mb-3">📧</div>
              <p>timomuller932@gmail.com</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6">
              <div className="text-3xl mb-3">📍</div>
              <p>Nürnberg 90427</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
