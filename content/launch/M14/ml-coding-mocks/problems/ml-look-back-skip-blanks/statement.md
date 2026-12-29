Implement one attention head where each place may look only at earlier real words.

**Write `look_back(x, wq, wk, wv, real)`.** Shapes: `(n, d)`, `(d, h)`, `(d, h)`, `(d, v)`, `(n,)`. Place $i$ holds $x_i$; `real[i]` is 1 for a word, 0 for a blank.

$$q_i = x_i W_q, \quad k_i = x_i W_k, \quad v_i = x_i W_v$$

Place $i$ may look at place $j$ only when $j \le i$ **and** $j$ is a word. For such pairs:

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{h}}$$

$$a_{ij} = \frac{\exp(s_{ij})}{\sum_{m} \exp(s_{im})}$$

summed over the places $m$ that $i$ may look at; others get weight 0. The output of place $i$ is $\sum_j a_{ij} v_j$.

- A blank place still gets an output, from the words before it.
- If place $i$ may look at nothing, all its weights and its output are 0.
- Scores can be in the thousands; the answer must still be a normal number.

**Return the outputs `(n, v)` and the weights `(n, n)`.** Do not change the inputs.
