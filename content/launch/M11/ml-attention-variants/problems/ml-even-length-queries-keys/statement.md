**This program is broken: find the bug and repair it.** Long queries and keys can make attention scores explode while a model trains. So the program makes them even in length first, and one learned number per head says how sharp the attention may be.

`Q` has shape `(n, H * s)`, `K` has shape `(m, H * s)` and `V` has shape `(m, H * p)`. The columns are cut into `H` heads in order: the first `s` (or `p`) columns belong to head 0. What the function **should** compute for head $h$ is

$$\hat{q}_i = \frac{q_i}{\max(\|q_i\|, \epsilon)}, \qquad \hat{k}_j = \frac{k_j}{\max(\|k_j\|, \epsilon)}$$

$$a_{ij} = \text{softmax}_j\left(g_h \, \hat{q}_i \cdot \hat{k}_j\right), \qquad o_i = \sum_j a_{ij} v_j$$

where $q_i$, $k_j$ and $v_j$ are the parts of token $i$ or $j$ **in that head**, $\|x\|$ is the root of the sum of squares, $\epsilon$ is `eps`, and $g_h$ is the head's own number `g[h]`. No token is hidden, and there is no $\sqrt{s}$ anywhere.

The team reports two things:

- with one head and ordinary vectors the outputs are right, but with several heads the attention is flatter than it should be, even when a query and a key of a head point the same way;
- a padding token, whose numbers are all zero, turns outputs into `nan`.

**Repair `even_attention(Q, K, V, g, eps)`** in the starter. It returns the outputs of all heads side by side, shape `(n, H * p)`. `H` is the length of `g`. Do not change the inputs.
