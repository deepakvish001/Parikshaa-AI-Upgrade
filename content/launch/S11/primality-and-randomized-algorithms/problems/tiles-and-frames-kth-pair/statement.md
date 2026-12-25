A tile maker has `n` square tiles, all of different sizes. A carpenter made `n` square wooden frames for them: every tile fits exactly one frame, and every frame fits exactly one tile. Tiles and frames got mixed up. Tiles are numbered 1 to `n`, and so are frames, and the numbers say nothing about size.

The sizes are too close to see by eye. You can only put one tile into one frame. `ask(i, j)` does this with tile `i` and frame `j` and returns:

- `-1` if the tile is loose (the tile is smaller than the frame),
- `0` if it fits exactly,
- `1` if it does not go in (the tile is bigger than the frame).

Two tiles can never be compared with each other, and neither can two frames.

**Find the tile that is the `k`-th smallest, and the frame that fits it.** You may call `ask` at most `30·n + 100` times. After that the program stops with `Too many questions`.

Write the function `kthPair(n, k, ask)` (in Python and C: `kth_pair`). It returns the tile number and the frame number. `ask` is already written for you. In C and C++ it is a global function, so your function receives only `n` and `k`.
