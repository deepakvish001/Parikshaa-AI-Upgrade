**Find the bug** in the function that brings a gradient back to an array's own shape after broadcasting.

A layer computes $y = a \odot b + c$ ($\odot$ multiplies entry by entry), where `a`, `b` and `c` may have different shapes. NumPy lines shapes up at their **right** ends; a missing axis on the left counts as size 1, and an axis of size 1 is stretched. So `(2, 1)`, `(3)` and `()` give a result of shape `(2, 3)`, where `()` is a single number.

Later layers hand back `G`, shaped like `y`, holding $\partial L / \partial y$. The program prints $\partial L / \partial a$, $\partial L / \partial b$ and $\partial L / \partial c$, each in the shape of its own array:

$$\frac{\partial L}{\partial a_p} = \sum_{q} G_q \, \frac{\partial y_q}{\partial a_p}$$

where $q$ runs over all entries of `y`. The main program computes `G * b`, `G * a` and `G`, all shaped like `y`, and calls `fit_back(wide, shape)` to bring each to the shape of `a`, `b` or `c`. The main program is right.

**What is seen.** Every gradient has the right shape, and even the right total. Shapes `(4)` or `(1, 4)` under a table of 3 rows learn well. A row factor of shape `(3, 1)` learns nonsense: nudging one entry does not move the loss as the gradient says.

**Find what is wrong and repair `fit_back(wide, shape)`.** `shape` is a tuple, maybe empty. Return an array of exactly this shape and do not change `wide`.
