The travel desk's helper works in steps. In every step the model **reads the whole conversation so far**, writes an answer, and one tool runs. The answer and the tool's result are then added to the conversation.

Before step 1 the conversation holds `start` tokens (the rules and the tool list). In step $k$ the model writes $o_k$ tokens and the tool gives back $r_k$ tokens. So step $k$ reads

$$c_k = \text{start} + \sum_{j<k} (o_j + r_j)$$

Part of this was already read in the step before, and the provider keeps it in a **cache**, but only in whole blocks of `block` tokens counted from the beginning. In step $k \ge 2$ the cached tokens are the largest multiple of `block` that is at most $c_{k-1}$. In step 1 nothing is cached.

There are three prices, in rupees for one million tokens: `p_in` for tokens read that are not cached, `p_cache` for cached tokens, `p_out` for tokens written. A step's bill is the sum of the three parts. The tool's result costs nothing in its own step.

**Write `desk_bill(start, block, prices, out, res, tool, tools)`.** `prices` is `(p_in, p_cache, p_out)`; `out`, `res` and `tool` are integer arrays of length `n`; `tool[k]` is the number, from 0 to `tools - 1`, of the tool that ran in that step. Return two float arrays: the bill of every step, and the bill of every tool, which is the sum over the steps where it ran. A tool that never ran has 0. Do not change the inputs.
