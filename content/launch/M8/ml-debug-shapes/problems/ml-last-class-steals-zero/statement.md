A model looks at a cricket clip and gives every kind of shot a **score**; a higher score means it is more sure. There are `c` kinds. The labels in the file are whole numbers from `0` to `c - 1`: `0` is a drive, `1` a pull, and so on. Column `j` of the scores belongs to label `j`.

For clip $i$ with scores $z_{i0}, z_{i1}, \ldots$ and true label $y_i$, the loss is the cross entropy with the natural logarithm:

$$\ell_i = \log\left(\sum_{j} \exp(z_{ij})\right) - z_{i y_i}$$

The clip is a **hit** when the column with the largest score is its true label. If several scores share the largest value, the smallest of those columns is the model's answer.

Two things look odd in the report. A model that names every shot rightly and is very sure still gets a big loss on every clip and no hits. And when a drive (label `0`) is given a very high score in the **last** column, the report calls that a tiny loss.

The program runs without an error. **Find what is wrong and repair `shot_losses(scores, labels)`.** `scores` has shape `(n, c)` and `labels` is an integer array of shape `(n,)`. Return the `n` losses and the number of hits. Do not change the inputs. The reading and printing around the function are correct.
