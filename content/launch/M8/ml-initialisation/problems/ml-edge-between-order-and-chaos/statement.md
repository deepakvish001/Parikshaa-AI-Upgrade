Take a very wide and very deep network with `tanh` after every layer. Its weights start as random numbers with mean 0, and their size is told by the **weight variance** $w$. The biases start with mean 0 and variance $b$.

Send two inputs that are nearly the same through it. With small weights their gap dies out: deep layers no longer know which input came in. With large weights the gap grows until the two look like noise. Only on the edge between the two does a signal, and a gradient too, travel deep.

In a very wide network this can be worked out without any random numbers. Let $Z$ be a number from the standard normal distribution and $\mathbb{E}$ the mean over it.

**The level.** The variance of the values that enter the `tanh` changes from layer to layer as

$$q_{l+1} = w \cdot \mathbb{E}\left[\tanh(\sqrt{q_l}\, Z)^2\right] + b, \qquad q_0 = 1$$

and settles at a level $q^{*}$, the limit after endlessly many layers. It can be 0.

**The slope.** At that level each layer multiplies the square of a tiny gap by

$$\chi = w \cdot \mathbb{E}\left[\tanh'(\sqrt{q^*}\, Z)^2\right], \qquad \tanh'(u) = 1 - \tanh(u)^2$$

The gap dies out when $\chi < 1$ and grows when $\chi > 1$. The number $r = \ln \chi$ (natural logarithm) tells how fast: a signal lives for about $1 / |r|$ layers.

**Write `find_edge(b, w)`.** `b` and `w` are 1-D float arrays of the same length; entry `i` of both is one question. Return two arrays:

- the **edge**: the weight variance at which $\chi$ is exactly 1 when the bias variance is `b[i]`. There is always exactly one, and for `b[i] = 0` it is `1`. It does not depend on `w[i]`;
- the **rate** $r$ of the network with weight variance `w[i]` and bias variance `b[i]`.

Do not change the inputs. The mean over $Z$ has no closed form here, so you must work it out in numbers, precisely enough for the checker. A few points are not enough: at a high level the slope is a narrow spike.
