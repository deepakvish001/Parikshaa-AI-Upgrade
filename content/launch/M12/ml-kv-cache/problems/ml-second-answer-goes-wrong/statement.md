A small decoder reads a chat in **chunks** of token ids and keeps notes (keys and values) between them. The team reports: *the outputs of the first chunk are always right, but from the second chunk on they differ from a run that reads the whole chat at once.* The program does not crash.

**Find what is wrong and repair the class `Decoder`** in the starter. Its two methods keep their names and arguments.

This is what the outputs must be. The tokens of one chat are counted `0, 1, 2, ...` from its first token to its last. The row of token `i` is the sum of its embedding and its **place row**:

$$x_i = E[\text{token}_i] + \text{place}(i)$$

`place(i)` has `d` numbers (`d` is even). For $u = 0, 1, \ldots, d/2 - 1$ they are $\sin(i / 100^{2u/d})$ at index $2u$ and $\cos(i / 100^{2u/d})$ at index $2u + 1$. The function `place_rows` in the starter works these out **correctly** for any array of places.

Then, with $q_i = x_i W_q$, $k_j = x_j W_k$ and $v_j = x_j W_v$, where a query has `k` numbers:

$$o_i = \sum_{j \le i} a_{ij} v_j, \qquad a_{ij} = \frac{\exp(q_i \cdot k_j / \sqrt{k})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{k})}$$

`feed(tokens)` gets the ids of the next chunk (1-D, at least one) and returns the outputs of these tokens only, shape `(c, m)`. The program around the class makes a new `Decoder` for each chat, feeds the chunks in order and prints every output row.
