A carpenter lines up saw cuts with laser beams. A beam is an arrow of `m` numbers, and the bench runs along the first number only. One flat mirror, held in the right way, throws the first beam exactly along the bench. All other beams hit the same mirror.

A mirror is set by an arrow $v$ that stands straight out of its face. It sends an arrow $w$ to

$$w' = w - 2 \cdot \frac{v \cdot w}{v \cdot v} \, v$$

where $v \cdot w$ is the dot product. A mirror never changes a length.

The beams are the **columns** of a table with `m` rows and `n` columns. After the mirror the first column must be $(\alpha, 0, \dots, 0)$. Two numbers $\alpha$ have the right length. Take this one:

- $\alpha$ has the **opposite** sign to the first number of the first column
- if that first number is 0, $\alpha$ is **negative**

**Write `mirror_table(table)`.** `table` is an `(m, n)` float array. Find the mirror for its first column and return the new `(m, n)` table with **every** column mirrored. If the first column is all zeros, no mirror is needed: return the same numbers. Do not change the input; the program checks this and prints `the inputs were changed` if you did.

With `m = 20000` a table of `m` by `m` numbers does not fit in memory.
