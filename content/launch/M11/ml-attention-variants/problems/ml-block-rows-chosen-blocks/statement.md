A long text is cut into **blocks** of `b` tokens, numbered from 0. The last block may be shorter. A token does not hear the whole text. It hears every token of the blocks its own block is allowed to hear. Block `i` hears:

- block `i` itself, and its neighbours `i - 1` and `i + 1` when they exist,
- the first `g` blocks of the text (all blocks, when there are fewer than `g`),
- block `j` for every given pair `(i, j)`. The pair works one way only: it does not let block `j` hear block `i`.

A block that is named in more than one of these ways is still heard **once**. Let $H(t)$ be all tokens that token $t$ hears. With query $q_t$, keys $k_s$, values $v_s$ and query size $d$, the output of token $t$ is

$$o_t = \sum_{s \in H(t)} \frac{\exp(q_t \cdot k_s / \sqrt{d})}{\sum_{u \in H(t)} \exp(q_t \cdot k_u / \sqrt{d})} \, v_s$$

**Write `chosen_block_attention(Q, K, V, b, g, pairs)`.** `Q` and `K` have shape `(n, d)`, `V` has shape `(n, m)`, `pairs` is an integer array of shape `(p, 2)` and `p` may be 0. Return the outputs, shape `(n, m)`. There is no other mask: a token may hear later tokens. The memory limit is too small for a table of `n` by `n` numbers in the largest tests, and a plain Python loop over all heard pairs is too slow.
