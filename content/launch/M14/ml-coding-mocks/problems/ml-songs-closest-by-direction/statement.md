Second half of the hour: here is a small program by a colleague. A folk music app keeps `n` songs, each described by `d` numbers, one song a row. A listener is described by `d` numbers too. The closeness of song $x$ and listener $q$ is

$$s(x, q) = \frac{x \cdot q}{\|x\| \, \|q\|}$$

where $x \cdot q$ is the sum of the products and $\|x\|$ is the square root of the sum of the squares of $x$. If $x$ or $q$ is all zeros, the closeness is 0.

**What we saw.** In the demo there were 4 songs with 4 numbers each, and the program printed an answer without any complaint. On the real table, with thousands of songs, it stops with an error. One listener also says that even the demo gave her the wrong song first.

**Find the fault and repair `closest_songs(table, query, k)`.** `table` is a float array of shape `(n, d)` and `query` a float array of shape `(d,)`. Every closeness is rounded to 9 decimals. Return the row numbers of the `k` closest songs, the closest first, and their rounded closeness in the same order. When two songs have the same rounded closeness, the smaller row number comes first. Do not change the inputs.

The starter holds the whole program as we found it. You may repair it or write the function again.
