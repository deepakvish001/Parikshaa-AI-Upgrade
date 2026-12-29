Run a pile of food bowls where you can push, pop, and add food to the top `k` bowls.

There are `q` actions, in order:

- `1 a`: put a new bowl with `a` grams on **top**.
- `2`: take the top bowl away and **record its grams**; if the pile is empty, record `-1`.
- `3 k b`: add `b` grams to **each of the top `k` bowls**. With fewer than `k` bowls, every bowl gets `b`. An empty pile stays empty.

**Return the recorded numbers, in order.**

Write the function `bowlLog(kind, a, b)` (in Python and C: `bowl_log`). Action `i` has type `kind[i]`. For type 1, `a[i]` is the grams and `b[i]` is 0. For type 2, both are 0. For type 3, `a[i]` is `k` and `b[i]` is the extra grams. In C the function writes the records into `taken` and returns how many there are.
