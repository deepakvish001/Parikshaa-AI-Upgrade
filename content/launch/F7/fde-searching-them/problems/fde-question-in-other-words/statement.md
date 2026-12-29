"My mother is alone now, can she get some money?" asks a caller. The circular says *widow pension*, so no word is the same. The helpline's vendor therefore turns every text into a **vector**: texts that mean the same point the same way.

In March the vendor changed its model. The circulars are being turned into vectors again, a few each night, and the table is half old, half new. Since then the operators see strange results: a vector of one model says nothing about a vector of another, even when both have the same number of values.

**Write `nearest(question, rows, k)`.** `question` is a dict with `model` and `vec`. Each row is a dict with `id`, `model` and `vec`. Return a dict with:

- `redo`: the IDs of the rows that cannot be used, in the order of `rows`. These are the rows whose `model` is not the question's, whose `vec` is `null` (`None` in Python), or whose `vec` holds only zeros;
- `hits`: the `k` usable rows with the largest cosine, as pairs `[id, cosine]`, largest first.

The cosine of `a` and `b` is the sum of the products `a[i] * b[i]`, divided by the length of `a` times the length of `b`. A length is the square root of the sum of the squares. **Round it to 4 decimals with `round(c, 4)`, then compare**; if two are equal, the smaller ID (as text) comes first. A negative cosine is still a result.

If the question's own vector holds only zeros, `hits` is empty.

The program around your function reads the cases and prints your dict.
