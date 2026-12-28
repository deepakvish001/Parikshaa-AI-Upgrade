A small function turns `d` numbers into `m` numbers through `h` hidden ones:

$$a = W_1 x + b, \qquad y = W_2 \, \phi(a), \qquad \phi(a) = \log(1 + e^a)$$

The log is the natural one and $\phi$ works on each number alone. Let $J$ be the table of all derivatives at the point $x$: it has `m` rows and `d` columns, and $J_{ij} = \partial y_i / \partial x_j$.

Two questions come up all the time:

- **Push.** If `x` starts to move in the direction `v`, how does `y` start to move? The answer is $J v$, with `m` numbers.
- **Pull.** If we care about the mix $u \cdot y$ of the outputs, how does it change with each input? The answer is $J^\top u$, with `d` numbers.

**Write `push_and_pull(W1, b, W2, X, V, U)`.** The shapes are `W1` `(h, d)`, `b` `(h,)`, `W2` `(m, h)`, `X` and `V` `(n, d)`, `U` `(n, m)`. Row $r$ of `X`, `V` and `U` belong together, and $J$ is taken at row $r$ of `X`. Return two arrays: the pushes, shape `(n, m)`, and the pulls, shape `(n, d)`.

Both `d` and `m` can be 14000 while `h` is 2; then $J$ alone needs 1.5 GB, more than you have. Entries of $a$ can be in the thousands. Do not change the inputs. A free test of your work: in every row $u \cdot (Jv)$ and $v \cdot (J^\top u)$ are the same number.
