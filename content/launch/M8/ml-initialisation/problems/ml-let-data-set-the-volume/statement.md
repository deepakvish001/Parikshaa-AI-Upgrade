Before a concert the sound engineer lets the band play one short piece and sets a volume knob and a level knob for every microphone. We do the same with a network: one batch of real data sets two knobs for every unit, before any training.

The network has `L` layers. Rows are samples. The input of the first layer is the batch, $H_0 = X$. In layer $l$ the given weights $W_l$ (shape `(units in, units out)`) and the knobs of its units work like this:

$$Z_l = H_{l-1} W_l, \qquad Y_l = Z_l \odot s_l + b_l, \qquad H_l = \max(Y_l, 0)$$

The sign $\odot$ means entry by entry: each column of $Z_l$, one unit, is multiplied by its own scale from $s_l$, and its own shift from $b_l$ is added. The max is entry by entry too.

Choose all $s_l$ and $b_l$ so that, for the batch `X`, every column of **every** $Y_l$ has mean 0 and variance 1. The variance has divisor $n$, the number of rows, and every scale is positive.

A unit whose column of $Z_l$ has a standard deviation under `0.000001` counts as **constant**. No scale can help it: its scale is `1`, and its shift makes its column of $Y_l$ zero.

Then the knobs stay where they are and another batch, `fresh`, goes through the network. Look at $Y_{L}$, the output of the last layer before the max.

**Write `set_the_volume(X, weights, fresh)`.** `weights` is a list of `L` float arrays. Return three things: a list with one pair `(s, b)` of 1-D arrays for each layer; the mean of all entries of $Y_{L}$ for `fresh`; and their standard deviation (divisor: the number of entries). Do not change the inputs.
