**Interviewer:** "Write one attention head for me, from the formula to code that runs on a real batch. I will give you ugly inputs, so think about the rows that can go wrong."

A sentence has `n` places, and place $i$ holds a vector $x_i$. Some places are only filling (blanks): `real[i]` is 1 for a word and 0 for a blank. From each place we make a query, a key and a value:

$$q_i = x_i W_q, \quad k_i = x_i W_k, \quad v_i = x_i W_v$$

Place $i$ may look at place $j$ only when $j \le i$ **and** place $j$ is a word. For such a pair the score is

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{h}}$$

where $h$ is the length of a key. The weights of place $i$ are the shares

$$a_{ij} = \frac{\exp(s_{ij})}{\sum_{m} \exp(s_{im})}$$

with the sum over the places $m$ that $i$ may look at. A place it may not look at has weight 0. The output of place $i$ is $\sum_j a_{ij} v_j$.

- A blank place still gets an output, from the words before it.
- If place $i$ may look at nothing, all its weights and its whole output are 0.
- Scores can be in the thousands. The answer must still be a normal number.

**Write `look_back(x, wq, wk, wv, real)`.** The shapes are `(n, d)`, `(d, h)`, `(d, h)`, `(d, v)` and `(n,)`. Return the outputs, shape `(n, v)`, and the weights, shape `(n, n)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
