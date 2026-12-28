Each depot stands at the mean of its own tea stalls. A stall's travel cost is its **squared distance** to its depot. The owner asks two things: what does each depot cost, and how much did having several depots help?

Let $x_i$ be the row of stall $i$, $S_j$ the stalls of depot $j$, $c_j$ the mean of the rows in $S_j$, and $m$ the mean of **all** stalls. Then

$$W_j = \sum_{i \in S_j} \|x_i - c_j\|^2 \qquad W = \sum_{j} W_j \qquad T = \sum_{i} \|x_i - m\|^2$$

$W_j$ is the bill of one depot, $W$ the whole bill, and $T$ the bill if one depot in the middle served everyone. The share of the cost that the depots removed is

$$R = 1 - \frac{W}{T}$$

**Write `travel_bill(stalls, owner, k)`.** `stalls` is a float array of shape `(n, d)`, `owner` a whole-number array of shape `(n,)` with depot numbers from `0` to `k - 1`. Return the `k` bills $W_j$, then $W$, then $R$. A depot without stalls has the bill `0`. If all stalls are at one and the same place, $T$ is zero and $R$ is `1` by our rule.

The program around your function reads the cases and prints the results.
