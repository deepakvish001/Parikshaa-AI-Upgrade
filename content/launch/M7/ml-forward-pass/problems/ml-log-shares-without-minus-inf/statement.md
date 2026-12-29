Compute log-softmax for scores that may be huge or masked, and the mean loss.

`Z` has shape `(n, c)`:

$$L_{ik} = \log \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

Scores are up to 10000 and down to -10000. A class that is **not allowed** has score `-inf`: it takes no share and its log share is `-inf`. Every other log share is an ordinary finite number and must be printed as one.

`y` `(n,)` holds each row's right class, counted from 0. It is always allowed. $y_i$ is the right class of row $i$:

$$\text{loss} = -\frac{1}{n} \sum_{i} L_{i, y_i}$$

**Write `log_shares(Z, y)`.** **Return the table $L$** of shape `(n, c)` **and the mean loss**. Do not change the inputs.
