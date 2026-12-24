A branch railway starts at a junction. Each station has at most two lines going on, left and right. Three inspectors walk this network, and each writes a list of stations. All three finish the left side of a station before its right side.

- **Anil** writes a station **before** its two sides.
- **Bina** writes a station **between** its left side and its right side.
- **Charu** writes a station **after** both sides.

Every station has its own number. **For station `x`, find its place in each of the three lists**, counting from 1.

Write the function `placeInRounds(root, x)` (in Python and C: `place_in_rounds`) that returns the three places, Anil's first, then Bina's, then Charu's. `root` is the top node; the tree is already built for you from the input.
