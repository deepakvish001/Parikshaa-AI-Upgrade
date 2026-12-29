There are `n` tiles of different sizes and `n` frames; every tile fits exactly one frame, and every frame exactly one tile. Both are numbered 1 to `n`, and the numbers say nothing about size. **Find the tile that is the `k`-th smallest, and the frame that fits it.**

You can only put one tile into one frame. `ask(i, j)` does this with tile `i` and frame `j` and returns:

- `-1` if the tile is smaller than the frame,
- `0` if it fits exactly,
- `1` if the tile is bigger than the frame.

Two tiles can never be compared with each other, and neither can two frames. You may call `ask` at most `30·n + 100` times. After that the program stops with `Too many questions`.

Write the function `kthPair(n, k, ask)` (in Python and C: `kth_pair`). It returns the tile number and the frame number. `ask` is already written for you. In C and C++ it is a global function, so your function receives only `n` and `k`.
