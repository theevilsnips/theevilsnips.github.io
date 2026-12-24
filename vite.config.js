import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig
  ({
    input: {
      main: resolve(import.meta.dirname, 'index.html'),
      html: resolve(import.meta.dirname, 'html/index.html'),
      tictactoe: resolve(import.meta.dirname, 'html/tictactoe.html'),
      kine_balls: resolve(import.meta.dirname, 'html/simulations/2d.html'),
      fluid_grid: resolve(import.meta.dirname, 'html/simulations/fluid_grid.html'),
      three_tori: resolve(import.meta.dirname, 'html/three_js/index.html')
    },
  })