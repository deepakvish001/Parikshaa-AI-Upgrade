A joiner's model has `n` corner blocks and `m` rods. Rod `i` joins blocks `u` and `v` and is fixed with a glue mix `w`. Two rods may join the same pair of blocks, and a rod may join a block to itself (a loop).

A **frame** is any set of rods (also the empty set) in which every block is touched by an **even** number of rod ends. A loop touches its block twice. The **mix** of a frame is the XOR of the glue mixes of its rods (`0` for the empty frame).

**For each of the `q` requested values `t`, count the frames whose mix is exactly `t`, modulo 1000000007.**

Write the function `closedFrames(n, rods, asks)` (in Python and C: `closed_frames`). It returns one count for each request.
