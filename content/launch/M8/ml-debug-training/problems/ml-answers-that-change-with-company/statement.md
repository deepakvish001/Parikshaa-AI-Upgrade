**Find the bug** in the scoring function of a network with one hidden layer and **batch normalisation**. A clip is a row $x$ of `X`, shape `(n, d)`.

`net` is a dictionary: `A` (shape `(d, h)`), `v` (shape `(h,)`) and the number `c` are weights; `mean` and `var` (shape `(h,)`) are the running mean and variance of the hidden units; `rate` is a number $r$.

**`learn(net, X)` is right and stays as it is.** It takes a learning batch, computes $H = XA$, the mean $\mu$ and variance $\sigma^2$ of each column (divided by the number of rows), and moves the running values:

$$\text{mean} \leftarrow (1 - r) \cdot \text{mean} + r \cdot \mu \qquad \text{var} \leftarrow (1 - r) \cdot \text{var} + r \cdot \sigma^2$$

**`score(net, X)` should** score new clips in use. With $h = xA$ and $\epsilon = 0.00001$ (`EPS`), unit by unit:

$$u = \frac{h - \text{mean}}{\sqrt{\text{var} + \epsilon}} \qquad s = \sum_{j} v_j \cdot \max(u_j, 0) + c$$

It returns the array of `n` scores. A clip's score depends on the clip and on what was learnt, nothing else. Scoring leaves `net` and `X` as they were.

**What people see.** The same clip gets one score in the morning and another in the evening. A clip sent alone always gets exactly `c`.

**Find what is wrong and repair `score`.**
