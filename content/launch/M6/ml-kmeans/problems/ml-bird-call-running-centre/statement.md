A microphone in a forest sends bird calls in small batches. Each call is a row of `d` numbers. A small device keeps `k` typical calls, the **centres**, and improves them with every batch. It cannot store old calls.

The device also keeps a count $m_j$ for every centre $j$, how many calls it has taken so far. All counts start at `0` and are **never set back**. The calls come in the given order, `batch` calls at a time; the last batch may be shorter. For each batch it does two steps:

1. With the centres as they are **before** the batch, give every call of the batch to the centre with the smallest squared distance. On a tie take the lowest centre number.
2. Go through the calls of the batch in order. For a call $x$ that was given to centre $j$, first add 1 to $m_j$, then move the centre:

$$c_j \leftarrow c_j + \frac{1}{m_j} (x - c_j)$$

**Write `running_centres(calls, start, batch)`.** `calls` is a float array of shape `(n, d)` and `start` a float array of shape `(k, d)` with the first centres. Return the final centres, shape `(k, d)`, and the `k` final counts. Do not change the inputs.

The program around your function reads the cases and prints the results.
