Find the `k` rows whose vectors are nearest to the question's vector, and list the rows that cannot be used.

A helpline turns each text into a **vector**, so that "My mother is alone now" finds *widow pension*: texts that mean the same point the same way. In March the vendor changed its model, and the table is half old, half new. Vectors of two models cannot be compared, even when they have the same number of values.

**Write `nearest(question, rows, k)`.** `question` is a dict with `model` and `vec`. Each row is a dict with `id`, `model` and `vec`.

The cosine of `a` and `b` is the sum of the products `a[i] * b[i]`, divided by the length of `a` times the length of `b`. A length is the square root of the sum of the squares. **Round it to 4 decimals with `round(c, 4)`, then compare.** A negative cosine is still a result.

**Return a dict with:**

- `redo`: the IDs of the rows that cannot be used, in the order of `rows`: their `model` is not the question's, or their `vec` is `null` (`None` in Python) or holds only zeros;
- `hits`: the `k` usable rows with the largest cosine, as pairs `[id, cosine]`, largest first; if two are equal, the smaller ID (as text) comes first. If the question's own vector holds only zeros, `hits` is empty.
