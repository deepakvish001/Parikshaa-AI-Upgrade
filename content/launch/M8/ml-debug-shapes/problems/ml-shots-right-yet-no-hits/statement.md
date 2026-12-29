**Find the bug** in a function that computes cross-entropy losses and counts correct predictions.

A model gives every one of `c` classes a **score**. Labels are whole numbers from `0` to `c - 1`. Column `j` of the scores belongs to label `j`. For row $i$ with scores $z_{i0}, z_{i1}, \ldots$ and true label $y_i$, the loss uses the natural logarithm:

$$\ell_i = \log\left(\sum_{j} \exp(z_{ij})\right) - z_{i y_i}$$

A row is a **hit** when the column with the largest score is its true label. If several columns share the largest value, the smallest of them is the model's answer.

A model that is very sure and always right still gets a big loss and no hits. And when label `0` gets a very high score in the last column, the report calls that a tiny loss.

**Find what is wrong and repair `shot_losses(scores, labels)`.** `scores` has shape `(n, c)` and `labels` is an integer array of shape `(n,)`. Return the `n` losses and the number of hits. Do not change the inputs. The reading and printing around the function are correct.
