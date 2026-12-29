For a two-layer network, compute $J v$ and $J^\top u$ for many rows without building $J$.

$$a = W_1 x + b, \qquad y = W_2 \, \phi(a), \qquad \phi(a) = \log(1 + e^a)$$

Natural log; $\phi$ works on each number. $J$ is the `m` × `d` Jacobian at $x$, $J_{ij} = \partial y_i / \partial x_j$.

- **Push:** if `x` moves in direction `v`, `y` moves by $J v$ (`m` numbers).
- **Pull:** the change of $u \cdot y$ with each input is $J^\top u$ (`d` numbers).

**Write `push_and_pull(W1, b, W2, X, V, U)`.** Shapes: `W1` `(h, d)`, `b` `(h,)`, `W2` `(m, h)`, `X` and `V` `(n, d)`, `U` `(n, m)`. Row $r$ of `X`, `V`, `U` belong together, and $J$ is taken at row $r$ of `X`.

**Return two arrays: the pushes `(n, m)` and the pulls `(n, d)`.**

`d` and `m` can be 14000 while `h` is 2; then $J$ alone needs 1.5 GB, more than you have. Entries of $a$ can be in the thousands. Do not change the inputs. A free check: in every row $u \cdot (Jv)$ equals $v \cdot (J^\top u)$.
