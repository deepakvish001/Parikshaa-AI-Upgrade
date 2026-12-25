Meena must type a line `s` of `n` small letters. Typing one letter takes 1 second.

Her typewriter has an **again** button. She may use it in one way only: first type the first `L` letters of the line, then press **again** some number of times. Each press adds one more copy of those `L` letters and takes `c` seconds. After that she types the rest of the line letter by letter. The finished line must be exactly `s`, and nothing can be erased. She can choose `L` once. She may also not use the button at all.

**Find the least time needed, and the block length `L` to use.** If several values of `L` give the least time, take the smallest. If the button does not make her strictly faster than typing everything, report `L = 0`.

Write the function `fewestPresses(s, c)` (in Python and C: `fewest_presses`) that returns the time and `L`.
