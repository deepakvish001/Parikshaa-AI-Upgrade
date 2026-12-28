In one attention head every token row $x_i$ gives a query $q_i = x_i W_q$, a key $k_i = x_i W_k$ and a value $v_i = x_i W_v$. The output of token `i` is a weighted mean of the values of all tokens up to `i`, itself included:

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{k}}, \qquad a_{ij} = \frac{\exp(s_{ij})}{\sum_{l \le i} \exp(s_{il})}, \qquad o_i = \sum_{j \le i} a_{ij} v_j$$

Here `k` under the root is the length of a query row. A token never looks at a later token.

While a model talks, the tokens do not come all at once. First comes the prompt, then small **chunks**, often of a single token. Reading everything again for each chunk is too slow. So the head must remember what it needs from the earlier chunks.

**Write the class `CachedHead`** with two methods:

- `__init__(self, Wq, Wk, Wv)`: the weights, of shapes `(d, k)`, `(d, k)` and `(d, m)`. No token has been seen yet.
- `feed(self, X)`: the next chunk, of shape `(c, d)` with `c ≥ 1`. Return the outputs of **these** `c` tokens, shape `(c, m)`.

All outputs together must be the same as when the whole sequence is given at once. Scores can be larger than 1000 or smaller than -1000, and the answer must still be a proper number. Do not change the inputs.

The program around your class makes a new head for each case, feeds the chunks in order and prints all output rows. It gives you every chunk only once.
