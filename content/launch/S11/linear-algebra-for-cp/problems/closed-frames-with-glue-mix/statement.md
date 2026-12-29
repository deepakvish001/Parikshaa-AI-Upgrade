A model has `n` corner blocks and `m` rods; rod `i` joins blocks `u` and `v` and has glue mix `w`. **For each of the `q` requested values `t`, count the frames whose mix is exactly `t`, modulo 1000000007.**

- A **frame** is any set of rods (also the empty set) in which every block is touched by an **even** number of rod ends.
- The **mix** of a frame is the XOR of the glue mixes of its rods (`0` for the empty frame).
- Two rods may join the same pair of blocks.
- A rod may join a block to itself (a loop). A loop touches its block twice.

Write the function `closedFrames(n, rods, asks)` (in Python and C: `closed_frames`). It returns one count for each request.
