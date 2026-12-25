There are `n` poles on a straight road. Pole `i` stands `x[i]` metres from the start, and the poles are given from nearest to farthest. It serves `w[i]` houses, which may be `0`.

Every house needs **its own wire** from the transformer to its pole, so putting the transformer at position `p` costs `w[i] · |x[i] - p|` metres of wire for pole `i`.

You get `q` events, in order:
- `1 i v`: pole `i` now serves `v` houses.
- `2 l r`: one transformer must feed only the poles `l` to `r`. You may place it anywhere on the road. **Print the least total length of wire.**

A question builds nothing and changes nothing. If none of these poles has a house, the answer is `0`.

Write the function `wireNeeded(x, w, events)` (in Python and C: `wire_needed`) that returns the answers of the type 2 events in order.
