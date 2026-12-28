Ek picture model ek row ke $d$ numbers ko aise milata hai ki use bilkul exact ulta kiya ja sake. Isme $L$ layers hain, number $k = 0, 1, \dots, L - 1$. Layer $k$ mein coordinate $j$ **dekhta** hai jab $j + k$ even ho, aur **hilta** hai jab $j + k$ odd ho.

Maan lo $h$ wo row hai jo layer mein aati hai. Sirf dekhne wale coordinates se layer har hilne wale coordinate $j$ ke liye ek log scale $s_j$ aur ek shift $m_j$ nikalti hai:

$$s_j = \text{cap} \cdot \tanh\left(\sum_{i \text{ watches}} h_i S_{ij} + u_j\right), \qquad m_j = \sum_{i \text{ watches}} h_i T_{ij} + v_j$$

Dekhne wala coordinate layer se waisa hi nikalta hai. Hilne wala $y_j = h_j \cdot \exp(s_j) + m_j$ ban kar nikalta hai.

**`run_stack(X, Y, layers, cap)` likho.** `layers` mein `L` tuples `(S, u, T, v)` hain; `S` aur `T` ki shape `(d, d)` hai, `u` aur `v` ki `(d,)`, aur `S[i, j]` upar wala $S_{ij}$ hai. `X` ki shape `(n, d)` hai aur `Y` ki `(m, d)`. Teen arrays return karo:

- `Z`, shape `(n, d)`: `X` ki rows sabhi layers ke baad, layer 0 pehle
- `logdet`, shape `(n,)`: `X` ki har row ke liye, `Z` ki uski row ke `X` ki row se derivative ke absolute determinant ka natural log
- `W`, shape `(m, d)`: wo rows jinhe poora stack `Y` ki rows mein badal deta

Inputs ko mat badalna. `S`, `u`, `T` aur `v` ki jo entries formula kabhi nahi padhta, unme koi bhi number ho sakta hai.
