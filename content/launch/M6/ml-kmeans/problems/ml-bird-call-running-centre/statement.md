Update `k` centres from bird calls arriving in small batches, without storing old calls.

Each call is a row of `d` numbers. Keep a count $m_j$ per centre $j$; all counts start at `0` and are **never set back**. Calls come in order, `batch` at a time (the last may be shorter). For each batch:

1. With the centres as they are **before** the batch, give every call of the batch to the centre with the smallest squared distance (tie: lowest centre number).
2. Go through the batch's calls in order. For a call $x$ given to centre $j$, first add 1 to $m_j$, then

$$c_j \leftarrow c_j + \frac{1}{m_j} (x - c_j)$$

**Write `running_centres(calls, start, batch)`.** `calls` is a float array of shape `(n, d)`, `start` one of shape `(k, d)` with the first centres. **Return the final centres**, shape `(k, d)`, **and the `k` final counts**. Do not change the inputs.
