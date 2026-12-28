A phone sorts each SMS into one of `C` folders. An SMS is a row of `d` counts (digits, links, capital letters and so on). The `k` stored messages nearest to the new one vote, but a message that is almost the same should count more than one that is barely similar.

With $r_i$ the Euclidean distance from the new message to stored message $i$, the weight of its vote is

$$w_i = \frac{1}{r_i}, \qquad r_i = \sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2}$$

and the share of folder $c$ is the weight given to it, divided by all the weight given by the $k$ voters.

- The voters are the `k` rows with the smallest distance. If two are equally far, the **smaller row index** comes first.
- **Exact match:** if one or more of the `k` voters have distance 0, only those voters count, each with weight 1. The others get weight 0.
- The answer is the folder with the largest share. Shares that differ by at most `1e-9` are equal, and then the **smallest folder number** wins.

**Write `folder_shares(X, folder, q, k, C)`.** `X` is an integer array of shape `(n, d)`, `folder` has length `n` with values from 0 to `C - 1`, `q` has length `d`. Return the chosen folder and a float array with the `C` shares, which add up to 1. A folder without a voter has share 0. Do not change the inputs.
