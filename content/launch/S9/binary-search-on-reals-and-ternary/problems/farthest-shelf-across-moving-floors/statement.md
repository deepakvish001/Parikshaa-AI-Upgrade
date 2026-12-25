A picker starts at one side of a huge godown and must reach the opposite side. On the way the picker crosses `n` floor zones, one after another. Zone `i` is `h[i]` metres deep, and the picker walks there at `v[i]` metres per minute, in any direction.

The picker has `T` minutes in all. While crossing, the picker can also move **sideways**. Inside each zone the walk may be slanted, and the slant can be different in every zone.

**Find the largest total sideways distance with which the picker can still finish crossing within `T` minutes.** If even walking straight across takes more than `T`, the answer is `-1`.

Write the function `farthest(h, v, T)` that returns this distance.
