Affine coupling layers ka stack aage chalao (log determinant ke saath), aur ulta bhi.

**`run_stack(X, Y, layers, cap)` likho.** `layers` `L` tuples `(S, u, T, v)` ki list hai; `S`, `T` `(d, d)`, `u`, `v` `(d,)` hain; neeche ka $S_{ij}$ `S[i, j]` hai. `X` `(n, d)`, `Y` `(m, d)` hai.

Layers $k = 0, 1, \dots, L - 1$ numbered hain. Layer $k$ mein coordinate $j$, $j + k$ even ho to **watches** (dekhta hai), odd ho to **moves** (badalta hai). Aane wali row $h$ ke sirf watching coordinates se:

$$s_j = \text{cap} \cdot \tanh\left(\sum_{i \text{ watches}} h_i S_{ij} + u_j\right), \qquad m_j = \sum_{i \text{ watches}} h_i T_{ij} + v_j$$

Watching coordinate jaisa tha waisa nikalta hai. Moving wala $y_j = h_j \cdot \exp(s_j) + m_j$ ban kar nikalta hai.

**Teen arrays return karo:**

- `Z` `(n, d)`: saari layers ke baad `X` ki rows, layer 0 pehle;
- `logdet` `(n,)`: har row ke liye uski `Z` row ke uski `X` row se derivative ke absolute determinant ka natural log;
- `W` `(m, d)`: wo rows jinhe poora stack `Y` ki rows bana deta.

Inputs ko mat badalna. `S`, `u`, `T`, `v` ki jo entries formula kabhi padhta hi nahi, unme koi bhi number ho sakta hai.
