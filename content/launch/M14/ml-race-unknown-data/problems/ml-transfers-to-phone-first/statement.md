A village bank looks at `d` numbers of every transfer: the amount, the days since the last one, the change of the balance and so on. Later it learns which transfers were bad. Bad ones are rare: 3 to 10 of 100 in most files.

You get `n` old transfers with their mark (1 for bad, 0 for fine) and `m` new ones without it. The bank will phone people in the order of your numbers. **Give every new transfer a score: the more suspicious, the larger.** Only the order counts, not the size.

What the bank can tell you about its data:

- Most numbers in a column are small, and a few are thousands of times larger. Some of those giants are typing mistakes, and they come in good rows too. Some columns also go far below zero.
- In some columns bad transfers are mostly larger, in some mostly smaller. An old cashier adds: "In one or two columns both a very small and a very large number made me look twice."
- Some columns tell nothing at all, and nobody knows which.

A case is judged by the share of pairs of one bad and one fine new transfer in which the bad one has the larger score. With $B$ the bad ones, $F$ the fine ones and $s_i$ your scores:

$$\text{AUC} = \frac{1}{|B| \cdot |F|}\sum_{i \in B}\sum_{j \in F}\left([s_i > s_j] + \frac{1}{2}[s_i = s_j]\right)$$

Here $[\ldots]$ is 1 when the condition holds and 0 when not. The score of a file is the plain mean of the AUC over its cases, and it is accepted when it is **at least 0.90**.

**Write `suspicion(rows, bad, later)`.** `rows` is an `(n, d)` float array, `bad` a 1-D array of 0 and 1, `later` an `(m, d)` float array. Return `m` finite numbers in the order of `later`. The cases have nothing to do with each other. Any method is welcome.
