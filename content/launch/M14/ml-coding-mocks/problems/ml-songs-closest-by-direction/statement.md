Repair `closest_songs(table, query, k)`, which finds the songs closest to a listener by cosine similarity. It ran in a demo with 4 songs of 4 numbers each, but on the real table with thousands of songs it stops with an error, and even the demo gave a wrong song first.

**What it should do.** `table` is a float array `(n, d)`, one song per row; `query` `(d,)`. The closeness of song $x$ and listener $q$:

$$s(x, q) = \frac{x \cdot q}{\|x\| \, \|q\|}$$

$x \cdot q$ is the sum of products, $\|x\|$ the square root of the sum of squares. If $x$ or $q$ is all zeros, closeness is 0. Round every closeness to 9 decimals.

**Return the row numbers of the `k` closest songs, closest first, and their rounded closeness** in the same order. Equal rounded closeness: smaller row number first. Do not change the inputs.

You may repair the program or rewrite the function.
