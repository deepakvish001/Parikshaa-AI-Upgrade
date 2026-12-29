**Find which bulbs are on after all the switch presses.**

- There are `n` rooms, each with one bulb. The wiring starts at room `1`. Every other room `i` gets its wire from one room `p_i` with a smaller number.
- Pressing the switch of room `x` flips the bulb of room `x` and of **every room fed through it**: the rooms wired from `x`, the rooms wired from those, and so on.
- There are `q` presses in all. The same switch may be pressed many times.
- The bulbs before are given as a string of `n` characters: `1` for on, `0` for off.

Write `finalLights(n, parent, lights, pressed)` (in Python and C: `final_lights`) that returns the new string.
