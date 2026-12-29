`n` plates of sizes `1` (smallest, on top) to `n` (biggest, bottom) are stacked on shelf `src`. Move the stack to shelf `dst`, using shelf `via` as helper (shelves `A`, `B`, `C`):

- one **move** takes one top plate and puts it on another shelf;
- a bigger plate never goes on a smaller one.

There is exactly one way with the fewest moves. **For each of `t` tests, print the number of moves of that way, then the moves in order**, each as `plate x: P -> Q` (plate `x` goes from shelf `P` to shelf `Q`).

Write it as a recursive function `movePlates(n, src, dst, via, moves)` (in Python and C: `move_plates`) that adds the moves to `moves` and returns how many it made. Trust the smaller call: if `movePlates(n - 1, ...)` can shift the `n - 1` small plates, what is left for plate `n`?
