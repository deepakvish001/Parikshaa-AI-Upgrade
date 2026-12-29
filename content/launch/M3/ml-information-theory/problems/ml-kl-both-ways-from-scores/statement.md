From two sets of raw scores, compute both KL divergences for each row without overflow.

Scores $a_1, \dots, a_k$ become shares, every share above 0, by

$$p_i = \frac{\exp(a_i)}{\sum_{j=1}^{k} \exp(a_j)}$$

and the second player's scores give $q$ the same way. Compute (natural log):

$$\text{first} = \sum_{i=1}^{k} p_i \log \frac{p_i}{q_i} \qquad \text{second} = \sum_{i=1}^{k} q_i \log \frac{q_i}{p_i}$$

With exact numbers both are **finite**. But scores go up to 100000 in size, and a share may be too small for a float; the answers must still be right.

**Write `two_gaps(A, B)`.** `A`, `B` are float arrays of shape `(n, k)`: one row per position, one column per move.

**Return two 1-D arrays of length `n`:** `first` and `second` per row. Do not change the inputs. The surrounding program reads the cases and prints the results.
