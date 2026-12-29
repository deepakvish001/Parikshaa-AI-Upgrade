Find each depot's travel cost and how much having several depots helped. A stall's cost is its **squared distance** to its depot, and each depot stands at the mean of its stalls.

With $x_i$ the row of stall $i$, $S_j$ the stalls of depot $j$, $c_j$ their mean and $m$ the mean of **all** stalls:

$$W_j = \sum_{i \in S_j} \|x_i - c_j\|^2 \qquad W = \sum_{j} W_j \qquad T = \sum_{i} \|x_i - m\|^2$$

The share of cost removed by the depots is

$$R = 1 - \frac{W}{T}$$

**Write `travel_bill(stalls, owner, k)`.** `stalls` is a float array of shape `(n, d)`, `owner` a whole-number array of shape `(n,)` with depot numbers `0` to `k - 1`. **Return the `k` bills $W_j$, then $W$, then $R$.** A depot without stalls has bill `0`. If all stalls are at one place, $T$ is zero and $R$ is `1` by our rule.
