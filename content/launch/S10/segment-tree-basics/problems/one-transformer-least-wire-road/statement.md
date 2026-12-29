Under updates, find the least total wire when one transformer feeds only poles `l` to `r`.

There are `n` poles on a straight road. Pole `i` is `x[i]` metres from the start, given from nearest to farthest, and serves `w[i]` houses, which may be `0`.

Every house needs **its own wire** from the transformer to its pole, so a transformer at position `p` costs `w[i] · |x[i] - p|` metres for pole `i`.

There are `q` events, in order:
- `1 i v`: pole `i` now serves `v` houses.
- `2 l r`: one transformer feeds only poles `l` to `r`, and may be placed anywhere on the road. **Print the least total length of wire.**

A question changes nothing. If none of these poles has a house, the answer is `0`.

Write the function `wireNeeded(x, w, events)` (in Python and C: `wire_needed`) that returns the answers of the type 2 events in order.
