Rotis are stacked on a plate. New ones go **on top**, and rotis are taken only **from the top**. Each has some ghee, in grams. Process `q` commands:

- `1 x c`: put `c` rotis on top, one after another, each with `x` grams of ghee.
- `2`: take the **top** roti. **Print how much ghee it has**, or `-1` if the plate is empty.
- `3 k v`: add `v` grams of ghee to each of the **bottom `k` rotis** (the `k` that have been on the plate the longest). If there are fewer than `k`, every roti gets `v`. An empty plate gets nothing.

Write the class `RotiPlate` with the methods `push(x, c)`, `pour(k, v)` and `serve()` (in C: the functions `plate_push`, `plate_pour`, `plate_serve`).

The plate can hold millions of rotis, so adding ghee to them one by one is too slow. The ghee on one roti can pass `2^31`: use 64-bit integers.
