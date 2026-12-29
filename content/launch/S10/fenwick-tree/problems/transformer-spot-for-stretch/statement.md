Pick the best house for a transformer serving a range of houses.

- `n` houses stand on a road. House `i` is `p[i]` metres from the start (strictly increasing) with load `w[i]`, which may be `0`.
- A transformer for houses `l..r` must stand **at one of them**. At house `s`, the loss is the sum over `i` from `l` to `r` of `w[i] · |p[i] − p[s]|`.

There are `q` messages:

- `1 i x`: the load of house `i` becomes `x`.
- `2 l r`: find the house `s` in `l..r` with the smallest loss; on a tie, the **leftmost**.

**For every message of type 2, print `s` and the loss.** Write the function `transformerSpots(n, place, load, ops)` (in Python and C: `transformer_spots`).
