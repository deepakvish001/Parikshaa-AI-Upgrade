At the boys' hostel mess in Kanpur, Ramu kaka makes rotis and stacks them on one big steel plate. A new roti always goes **on top**, and the boys take rotis only **from the top**. Every roti has some ghee on it, in grams.

You get `q` commands, one per line:

- `1 x c`: a batch of `c` fresh rotis comes off the tawa. Ramu kaka puts them on top of the plate one after another, each with `x` grams of ghee.
- `2`: a boy takes the **top** roti. **Print how much ghee it has.** If the plate is empty, print `-1`.
- `3 k v`: Ramu kaka lifts the stack and pours `v` grams of ghee on each of the **bottom `k` rotis** (the `k` rotis that have been on the plate the longest). If the plate has fewer than `k` rotis, every roti gets `v` grams. An empty plate gets nothing.

Write the class `RotiPlate` with the methods `push(x, c)`, `pour(k, v)` and `serve()` (in C: the functions `plate_push`, `plate_pour`, `plate_serve`).

The plate can hold millions of rotis, and pouring on them one by one is too slow. The ghee on one roti can pass `2^31`: use 64-bit integers.
