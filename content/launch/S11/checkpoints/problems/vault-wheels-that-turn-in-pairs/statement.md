Find the fewest button presses that make every wheel show `0`.

- `n` wheels are in a circle, each showing a number from `0` to `m - 1`; after `m - 1` comes `0`. Wheel `i` starts at `d[i]`.
- Button `i` turns wheel `i` and wheel `i + 1` forward one step together. Button `n` turns wheel `n` and wheel `1`.
- Buttons may be pressed in any order, any number of times.

Write the function `fewestPresses(n, m, d)` (in Python and C: `fewest_presses`). **Return the fewest presses, or `-1` if it cannot be opened.**
