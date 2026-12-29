Find the least time to type the string `s` when one "repeat my opening block" button is available.

`s` has `n` small letters. Typing one letter takes 1 second.

You may use the **again** button in one way only: first type the first `L` letters, then press **again** some number of times. Each press adds one more copy of those `L` letters and takes `c` seconds. Then type the rest letter by letter. The finished line must be exactly `s`, and nothing can be erased. `L` is chosen once. You may also not use the button.

**Return the least time and the block length `L`.** If several `L` give it, take the smallest. If the button is not strictly faster than typing everything, report `L = 0`.

Write the function `fewestPresses(s, c)` (in Python and C: `fewest_presses`) that returns the time and `L`.
