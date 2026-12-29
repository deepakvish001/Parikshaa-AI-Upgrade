Work out the bill of every step of an agent, and of every tool.

In every step the model **reads the whole conversation so far**, writes an answer, and one tool runs; both are then added to the conversation. It starts with `start` tokens. In step $k$ the model writes $o_k$ tokens and the tool returns $r_k$, so step $k$ reads

$$c_k = \text{start} + \sum_{j<k} (o_j + r_j)$$

A **cache** keeps what was read before, in whole blocks of `block` tokens from the beginning. In step $k \ge 2$ the cached tokens are the largest multiple of `block` at most $c_{k-1}$; in step 1 none.

Prices are rupees per one million tokens: `p_in` for uncached reads, `p_cache` for cached, `p_out` for written. A step's bill is their sum. A tool result costs nothing in its own step.

**Write `desk_bill(start, block, prices, out, res, tool, tools)`.** `prices` is `(p_in, p_cache, p_out)`; `out`, `res`, `tool` are integer arrays of length `n`; `tool[k]`, from 0 to `tools - 1`, is the tool run in that step. Return two float arrays: each step's bill, and each tool's bill (sum of its steps, 0 if never run). Do not change the inputs.
