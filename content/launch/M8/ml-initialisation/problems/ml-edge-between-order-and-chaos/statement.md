For a very wide, very deep `tanh` network, find the weight variance at the edge between vanishing and exploding signals.

The weights have mean 0, with **variance** $w$; the biases have mean 0 and variance $b$. $Z$ is standard normal and $\mathbb{E}$ the mean over it.

**The level.** The variance of the values entering the `tanh` changes layer by layer as

$$q_{l+1} = w \cdot \mathbb{E}\left[\tanh(\sqrt{q_l}\, Z)^2\right] + b, \qquad q_0 = 1$$

and settles at $q^{*}$, the limit after endlessly many layers. It can be 0.

**The slope.** At that level each layer multiplies the square of a tiny gap between two inputs by

$$\chi = w \cdot \mathbb{E}\left[\tanh'(\sqrt{q^*}\, Z)^2\right], \qquad \tanh'(u) = 1 - \tanh(u)^2$$

The gap dies out when $\chi < 1$ and grows when $\chi > 1$. The number $r = \ln \chi$ (natural log) tells how fast: a signal lives about $1 / |r|$ layers.

**Write `find_edge(b, w)`.** `b` and `w` are 1-D float arrays of the same length; entry `i` of both is one question. Return two arrays:

- the **edge**: the weight variance at which $\chi$ is exactly 1 with bias variance `b[i]`. There is always exactly one; for `b[i] = 0` it is `1`. It does not depend on `w[i]`;
- the **rate** $r$ of the network with weight variance `w[i]` and bias variance `b[i]`.

Do not change the inputs. The mean over $Z$ has no closed form, so compute it numerically, precisely enough for the checker. A few points are not enough: at a high level the slope is a narrow spike.
