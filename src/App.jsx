/**
 * App - Main application component
 * @returns {JSX.Element} The root application layout
 */

import WeatherWidget from './components/WeatherWidget'

/**
 * App - Main application component
 * @returns {JSX.Element} The root application layout
 */
function App() {
  return (
    <div data-component="App">
      <WeatherWidget />
    </div>
  )
}

export default App