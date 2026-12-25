In a model-boat contest you may break rival autopilots in a test tank. Autopilot `i` copes with waves up to `wave[i]` and wind up to `wind[i]`. A trial **breaks it if the waves are higher than `wave[i]` or the wind is stronger than `wind[i]`**.

Your machines start at level 0. Raising the wave machine to level `X` costs `X` minutes, and raising the fan to level `Y` costs `Y` minutes. Each build is done once, and every later trial may use any levels up to `X` and `Y`. Filing one successful trial against one autopilot then costs `h` minutes. You have `T` minutes.

**Find the largest number of different autopilots you can break.**

Write the function `mostHacks(h, T, wave, wind)` (in Python and C: `most_hacks`).
