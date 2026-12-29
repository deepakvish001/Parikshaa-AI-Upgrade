Run a stack of affine coupling layers forward with its log determinant, and also backwards.

**Write `run_stack(X, Y, layers, cap)`.** `layers` is a list of `L` tuples `(S, u, T, v)`; `S`, `T` are `(d, d)`, `u`, `v` are `(d,)`; `S[i, j]` is $S_{ij}$ below. `X` is `(n, d)`, `Y` is `(m, d)`.

Layers are numbered $k = 0, 1, \dots, L - 1$. In layer $k$, coordinate $j$ **watches** when $j + k$ is even and **moves** when $j + k$ is odd. From the watching coordinates of the incoming row $h$ alone:

$$s_j = \text{cap} \cdot \tanh\left(\sum_{i \text{ watches}} h_i S_{ij} + u_j\right), \qquad m_j = \sum_{i \text{ watches}} h_i T_{ij} + v_j$$

A watching coordinate passes unchanged. A moving one leaves as $y_j = h_j \cdot \exp(s_j) + m_j$.

**Return three arrays:**

- `Z` `(n, d)`: rows of `X` after all layers, layer 0 first;
- `logdet` `(n,)`: for each row, the natural log of the absolute determinant of the derivative of its `Z` row by its `X` row;
- `W` `(m, d)`: the rows the whole stack would turn into the rows of `Y`.

Do not change the inputs. Entries of `S`, `u`, `T`, `v` that the formula never reads may hold any numbers.
