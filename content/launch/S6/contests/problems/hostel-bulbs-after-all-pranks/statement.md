A hostel has `n` rooms, each with one bulb. The wiring starts at room `1`. Every other room `i` gets its wire from one room `p_i` with a smaller number.

Each room has a switch. Pressing the switch of room `x` flips the bulb of room `x` and of **every room fed through it**: the rooms wired from `x`, the rooms wired from those, and so on. A flip turns an on bulb off and an off bulb on.

At night some students press switches, `q` presses in all. The same switch may be pressed many times. You are given which bulbs were on before, as a string of `n` characters: `1` for on, `0` for off.

**Find which bulbs are on after all the presses.**

Write the function `finalLights(n, parent, lights, pressed)` (in Python and C: `final_lights`) that returns the new string.
