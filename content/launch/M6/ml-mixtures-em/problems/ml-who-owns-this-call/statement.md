A recorder in a park measures `d` numbers for every bird call. We know the `k` kinds of birds there: kind $j$ makes a fraction $w_j$ of all calls, and its measurement $c$ is spread like a bell curve with mean $\mu_{jc}$ and variance $v_{jc}$, each measurement on its own.

The weighted density of call $x_i$ under kind $j$ is

$$p_{ij} = w_j \cdot \prod_{c=1}^{d} \frac{1}{\sqrt{2 \pi v_{jc}}} \exp\left(-\frac{(x_{ic} - \mu_{jc})^2}{2 v_{jc}}\right)$$

The **share** of kind $j$ in call $i$ is $r_{ij} = p_{ij} / \sum_{m} p_{im}$. The score of the whole recording is $\sum_i \log \sum_j p_{ij}$, with the natural log.

**Write `share_calls(x, weights, means, variances)`.** The shapes are `(n, d)`, `(k,)`, `(k, d)` and `(k, d)`. Return the array of shares, of shape `(n, k)`, and the score.

A call may be very far from every bird, so that each $p_{ij}$ is too small for a float. The shares and the score must still be right. A weight may be 0: that kind gets share 0.
