Compute each call's share among `k` bird kinds under a diagonal Gaussian mixture, and the log-likelihood of the recording.

Each call is `d` numbers. Kind $j$ makes a fraction $w_j$ of calls, and its measurement $c$ is normal with mean $\mu_{jc}$ and variance $v_{jc}$, independently. The weighted density of call $x_i$ under kind $j$ is

$$p_{ij} = w_j \cdot \prod_{c=1}^{d} \frac{1}{\sqrt{2 \pi v_{jc}}} \exp\left(-\frac{(x_{ic} - \mu_{jc})^2}{2 v_{jc}}\right)$$

The **share** is $r_{ij} = p_{ij} / \sum_{m} p_{im}$. The score is $\sum_i \log \sum_j p_{ij}$ (natural log).

**Write `share_calls(x, weights, means, variances)`.** Shapes `(n, d)`, `(k,)`, `(k, d)`, `(k, d)`. **Return the shares**, shape `(n, k)`, **and the score**.

A call may be so far from every bird that each $p_{ij}$ is too small for a float; the results must still be right. A weight may be 0: that kind gets share 0.
