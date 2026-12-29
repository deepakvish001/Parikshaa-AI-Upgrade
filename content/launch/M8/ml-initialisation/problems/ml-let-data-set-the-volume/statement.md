Use one batch of real data to set a scale and a shift for every unit, so each layer starts with mean 0 and variance 1.

The network has `L` layers. Rows are samples; $H_0 = X$. In layer $l$ the weights $W_l$ (shape `(units in, units out)`) and the unit knobs work like this:

$$Z_l = H_{l-1} W_l, \qquad Y_l = Z_l \odot s_l + b_l, \qquad H_l = \max(Y_l, 0)$$

$\odot$ is entry by entry: each column of $Z_l$ (one unit) is multiplied by its own scale from $s_l$, then its own shift from $b_l$ is added. The max is entry by entry.

Choose all $s_l$ and $b_l$ so that, for the batch `X`, every column of **every** $Y_l$ has mean 0 and variance 1 (divisor $n$, the number of rows), with every scale positive.

A unit whose column of $Z_l$ has standard deviation under `0.000001` is **constant**: its scale is `1`, and its shift makes its column of $Y_l$ zero.

Then keep the knobs fixed, send another batch `fresh` through, and look at $Y_{L}$, the last layer's output before the max.

**Write `set_the_volume(X, weights, fresh)`.** `weights` is a list of `L` float arrays. Return: a list with one pair `(s, b)` of 1-D arrays per layer; the mean of all entries of $Y_{L}$ for `fresh`; and their standard deviation (divisor: the number of entries). Do not change the inputs.
