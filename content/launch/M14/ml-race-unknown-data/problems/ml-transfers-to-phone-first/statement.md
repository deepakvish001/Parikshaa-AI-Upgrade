**Give every new bank transfer a suspicion score**, larger for more suspicious, so bad ones come first. Only the order matters.

**Write `suspicion(rows, bad, later)`.** `rows` `(n, d)` floats, `bad` 1-D of 0 and 1 (mark 1, for bad), `later` `(m, d)`. Return `m` finite numbers in the order of `later`. Cases are independent. Any method is welcome.

About the data:

- Bad transfers are rare: 3 to 10 of 100 in most files.
- Most values in a column are small, a few thousands of times larger. Some giants are typing mistakes, in good rows too. Some columns go far below zero.
- In some columns bad transfers are mostly larger, in some mostly smaller. In one or two, both very small and very large values are suspicious.
- Some columns say nothing; nobody knows which.

With $B$ bad and $F$ fine new ones and scores $s_i$:

$$\text{AUC} = \frac{1}{|B| \cdot |F|}\sum_{i \in B}\sum_{j \in F}\left([s_i > s_j] + \frac{1}{2}[s_i = s_j]\right)$$

$[\ldots]$ is 1 if true, else 0. The file score is the mean AUC over cases; accepted when **at least 0.88**.
