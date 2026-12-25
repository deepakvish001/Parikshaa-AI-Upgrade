A zookeeper keeps food bowls in one pile. Only the top of the pile can be reached. She does `q` actions of three kinds, in order.

- `1 a`: she puts a new bowl with `a` grams of food on **top** of the pile.
- `2`: she takes the top bowl to an animal. **Record how many grams it has.** If the pile is empty, record `-1`.
- `3 k b`: she adds `b` grams of food to **each of the top `k` bowls**. If the pile has fewer than `k` bowls, every bowl gets `b` grams. An empty pile stays empty.

**Return the recorded numbers, in order.**

Write the function `bowlLog(kind, a, b)` (in Python and C: `bowl_log`). Action `i` has type `kind[i]`. For type 1, `a[i]` is the grams and `b[i]` is 0. For type 2, both are 0. For type 3, `a[i]` is `k` and `b[i]` is the extra grams. In C the function writes the records into `taken` and returns how many there are.
