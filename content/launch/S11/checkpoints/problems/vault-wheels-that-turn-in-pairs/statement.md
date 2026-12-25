A vault lock has `n` wheels placed in a circle. Every wheel shows a number from `0` to `m - 1`, and after `m - 1` comes `0` again. At the start wheel `i` shows `d[i]`.

There are `n` buttons. Button `i` turns wheel `i` and wheel `i + 1` forward by one step together. Button `n` turns wheel `n` and wheel `1`. Buttons can be pressed in any order and any number of times.

The vault opens when every wheel shows `0`. **Find the fewest button presses that open it, or `-1` if it cannot be opened.**

Write the function `fewestPresses(n, m, d)` (in Python and C: `fewest_presses`).
