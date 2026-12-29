Compare attention weights with and without dividing scores by the root of the key size `d`. A dot product adds up `d` products, so longer lists give larger scores, and softmax then gives nearly everything to one speaker.

Every listener has a **query** and every speaker a **key**, both lists of `d` numbers:

$$\text{plain}_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad \text{calm}_{ij} = \frac{\text{plain}_{ij}}{\sqrt{d}}$$

Two numbers tell how sharp a row of weights (softmax of one listener's scores) is:

- the **biggest weight** in the row;
- the **entropy** in bits, which says how widely the attention is spread. It is 0 when one speaker gets everything and $\log_2 n$ when all `n` speakers get the same.

$$H = -\sum_{j=1}^{n} w_j \cdot \log_2 w_j$$

A weight of 0 adds 0 to the entropy.

**Write `calm_report(Q, K)`.** `Q` has shape `(m, d)`, one listener a row, and `K` has shape `(n, d)`, one speaker a row, both float64. **Return an array of shape `(m, 4)`.** Row `i` holds, for listener `i`: the biggest weight from the plain scores, the entropy from the plain scores, the biggest weight from the calm scores, the entropy from the calm scores. Scores can pass 1000, and weights can be so small that the float is 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
