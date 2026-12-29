**Find the largest total sideways distance with which a picker can still cross `n` floor zones within `T` minutes.** If even walking straight across takes more than `T`, the answer is `-1`.

- The zones are crossed one after another. Zone `i` is `h[i]` metres deep, and the picker walks there at `v[i]` metres per minute, in any direction.
- While crossing, the picker can also move **sideways**. Inside each zone the walk may be slanted, and the slant can be different in every zone.

Write the function `farthest(h, v, T)` that returns this distance.
