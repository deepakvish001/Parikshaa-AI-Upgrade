`n` houses stand along a road. House `i` is `p[i]` metres from the start, and `p` is strictly increasing. Its load is `w[i]` units, which may be `0`.

A transformer serves the houses `l..r`. It must stand **at one of these houses**. If it stands at house `s`, the loss is the sum over `i` from `l` to `r` of `w[i] · |p[i] − p[s]|`.

There are `q` messages:
- `1 i x`: the load of house `i` becomes `x`.
- `2 l r`: find the house `s` in `l..r` with the smallest loss. If several houses have it, take the **leftmost** one.

**For every message of type 2, print `s` and the loss.** Write the function `transformerSpots(n, place, load, ops)` (in Python and C: `transformer_spots`).
