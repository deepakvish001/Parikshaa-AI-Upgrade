A picture model mixes up the $d$ numbers of a row in a way that can be undone exactly. It has $L$ layers, numbered $k = 0, 1, \dots, L - 1$. In layer $k$ the coordinate $j$ **watches** when $j + k$ is even, and it **moves** when $j + k$ is odd.

Let $h$ be the row that enters the layer. From the watching coordinates alone the layer works out, for each moving coordinate $j$, a log scale $s_j$ and a shift $m_j$:

$$s_j = \text{cap} \cdot \tanh\left(\sum_{i \text{ watches}} h_i S_{ij} + u_j\right), \qquad m_j = \sum_{i \text{ watches}} h_i T_{ij} + v_j$$

A watching coordinate leaves the layer unchanged. A moving one leaves as $y_j = h_j \cdot \exp(s_j) + m_j$.

**Write `run_stack(X, Y, layers, cap)`.** `layers` is a list of `L` tuples `(S, u, T, v)`; `S` and `T` have shape `(d, d)`, `u` and `v` shape `(d,)`, and `S[i, j]` is the $S_{ij}$ above. `X` has shape `(n, d)` and `Y` has shape `(m, d)`. Return three arrays:

- `Z`, shape `(n, d)`: the rows of `X` after all layers, layer 0 first
- `logdet`, shape `(n,)`: for each row of `X`, the natural log of the absolute determinant of the derivative of its row of `Z` by the row of `X`
- `W`, shape `(m, d)`: the rows that the whole stack would turn into the rows of `Y`

Do not change the inputs. Entries of `S`, `u`, `T` and `v` that the formula never reads may hold any numbers.
