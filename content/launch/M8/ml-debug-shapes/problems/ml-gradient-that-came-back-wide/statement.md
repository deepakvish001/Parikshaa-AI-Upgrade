A lab builds its own small library for gradients, to predict crop prices. A layer works out

$$y = a \odot b + c$$

entry by entry ($\odot$ multiplies entry by entry), where `a`, `b` and `c` may have different shapes.

**How shapes meet.** NumPy lines the shapes up at their **right** ends. A missing axis on the left counts as size 1. An axis of size 1 is stretched: its one entry is used at every place of that axis. All other sizes must agree. So with shapes `(2, 1)`, `(3)` and `()` the result has shape `(2, 3)`, where `()` is a single number.

**What the program is meant to give.** The later layers hand back `G`, of the shape of `y`: `G` holds $\partial L / \partial y$, the slope of the loss $L$ for each entry of `y`. The program prints $\partial L / \partial a$, $\partial L / \partial b$ and $\partial L / \partial c$, each in the shape of its own array. The slope for one entry says how fast $L$ changes when only this entry of `a`, `b` or `c` moves, wherever the layer uses it:

$$\frac{\partial L}{\partial a_p} = \sum_{q} G_q \, \frac{\partial y_q}{\partial a_p}$$

where $q$ runs over all entries of `y`.

The main program works out the wide arrays `G * b`, `G * a` and `G`, all in the shape of `y`, and calls `fit_back(wide, shape)` to bring each of them to the shape of `a`, `b` or `c`. The main program is right.

**What is seen.** Every gradient has the right shape, and even its total over all entries is right. An offset of shape `(4)` or `(1, 4)` under a table of 3 rows learns well. A row factor of shape `(3, 1)` learns nonsense: when one of its entries is nudged, the loss does not move as the gradient says.

The program runs. **Find what is wrong and repair `fit_back(wide, shape)`.** `shape` is a tuple, perhaps empty. Return an array of exactly this shape and do not change `wide`.
