Before you rent a machine you want to know what attention costs. In **self-attention** every token (a word or a piece of a word) asks every token, itself too. So a text of `n` tokens has an **attention map**, the table of weights, with `n` rows and `n` columns.

The work is split into `heads` parts, called **heads**. Each head has a map of its own and works with lists of `d / heads` numbers, where `d` is the size of a token's list. One layer does this for one text:

1. Four matrix products, each a table of shape `(n, d)` times a matrix of shape `(d, d)`. They make the queries, keys and values, and mix the result at the end.
2. In every head, the scores: `(n, d / heads)` times `(d / heads, n)`.
3. In every head, the mix: the map `(n, n)` times the values `(n, d / heads)`.

A product of an `(a, b)` table and a `(b, c)` table takes `a · b · c` multiplications. Count only the multiplications of these products; leave out softmax, scaling and additions.

The model has `layers` such layers and reads `batch` texts of `n` tokens at once. While it trains, the maps of **all** texts, layers and heads are kept in memory. Nothing else is counted as memory.

**Write `attention_bill(batch, heads, layers, n, d, dtype)`.** The first five are Python whole numbers, `d` can be divided by `heads`, and `dtype` is the name of a NumPy type: `float16`, `float32` or `float64`, which take 2, 4 and 8 bytes a number. Return two whole numbers: the multiplications for the whole batch, and the bytes of all maps. Both must be exact in every digit, and they can be larger than $2^{63}$.

The program around your function reads the cases and prints the results.
