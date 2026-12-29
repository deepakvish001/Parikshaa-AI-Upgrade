For station `x`, find its place in three lists made from a binary tree of stations, counting from 1.

Each station has at most a left and a right line going on. All three inspectors finish the left side of a station before its right side.

- **Anil** writes a station **before** its two sides.
- **Bina** writes a station **between** its left side and its right side.
- **Charu** writes a station **after** both sides.

Every station has its own number.

**Return the three places, Anil's first, then Bina's, then Charu's.**

Write the function `placeInRounds(root, x)` (in Python and C: `place_in_rounds`) that returns them. `root` is the top node; the tree is already built for you from the input.
