Compute attention for one **chunk** of new tokens, using a **cache** of the earlier keys and values, with rotary positions.

A chat model reads a text in chunks and does not read old words again. Each token has a seat number: 0, 1, 2, … over the **whole** text, not inside its chunk. Before scoring, queries and keys (not values) are turned by their seat $p$. Channels $2j$ and $2j+1$ form pair $j$, with speed $w_j = \text{base}^{-2j/d}$:

$$x'_{2j} = x_{2j}\cos(p w_j) - x_{2j+1}\sin(p w_j)$$

$$x'_{2j+1} = x_{2j}\sin(p w_j) + x_{2j+1}\cos(p w_j)$$

The score of query $q'$ with key $k'$ is $q' \cdot k' / \sqrt{d}$. A token looks at every token up to and including itself, never at a later one. Softmax over the allowed scores gives the weights, and the output is the weighted sum of the values.

**Write `read_chunk(cache_k, cache_v, q, k, v, base)`** for one chunk of `n` new tokens and `H` heads. All arrays are float64:

- `cache_k` has shape `(H, past, d)`: the keys of all earlier tokens, **already turned**. `cache_v` has shape `(H, past, m)`. For the first chunk `past` is 0.
- `q` and `k` have shape `(H, n, d)` and are **not turned yet**. `v` has shape `(H, n, m)`.

**Return `(out, new_cache_k, new_cache_v)`** with shapes `(H, n, m)`, `(H, past + n, d)` and `(H, past + n, m)`. The new cache goes into your next call. However the text is cut, the outputs must equal those of one pass over all of it. Do not change the inputs.

The program around your function cuts the text, calls you once a chunk and prints all outputs.
