A small network listens to bus stop announcements and gives each clip a clearness score. It has one hidden layer with **batch normalisation**. A clip is a row $x$ of `X`, which has shape `(n, d)`.

The network is a dictionary `net`: `A` (shape `(d, h)`), `v` (shape `(h,)`) and the number `c` are its weights; `mean` and `var` (shape `(h,)`) are the running mean and running variance of the hidden units; `rate` is a number $r$.

**`learn(net, X)` is right and stays as it is.** It sees a learning batch, works out $H = XA$, takes the mean $\mu$ and variance $\sigma^2$ of each column of $H$ (dividing by the number of rows), and moves the running values:

$$\text{mean} \leftarrow (1 - r) \cdot \text{mean} + r \cdot \mu \qquad \text{var} \leftarrow (1 - r) \cdot \text{var} + r \cdot \sigma^2$$

The weights are kept fixed here to make the check simple.

**`score(net, X)` should** score new clips when the network is in use. For each clip, with $h = xA$ and $\epsilon = 0.00001$ (`EPS` in the program), unit by unit:

$$u = \frac{h - \text{mean}}{\sqrt{\text{var} + \epsilon}} \qquad s = \sum_{j} v_j \cdot \max(u_j, 0) + c$$

It returns the array of `n` scores. The score of a clip depends on the clip and on what was learnt from learning batches, and on nothing else. Scoring leaves `net` and `X` as they were.

**What people see.** During learning all is well. In use, the same clip gets one score in the morning and another in the evening. A clip sent alone always gets exactly the score `c`, whatever is in it.

The program runs. **Find what is wrong and repair `score`.**
