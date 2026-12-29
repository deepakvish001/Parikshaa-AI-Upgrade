Build a late-interaction (ColBERT-style) search engine that keeps one vector per token, fast enough for large inputs.

**Write three functions:**

- `encode(tokens, E, P)`: unit vectors of one text, `(len(tokens), d)`.
- `build_index(docs, E, P, punct)`: `docs` a list of 1-D arrays, `punct` 1-D. Return `vectors` `(S, d)`, all stored vectors document after document, and `owner` `(S,)`.
- `search(vectors, owner, query, E, P, nq, k)`: return document numbers and their scores.

Tokens are numbered from 0, up to $V - 1$; every vector has length 1, and token 0 is `[MASK]`, never in a given text. Some are punctuation. `E` `(V, d)`, `P` `(M, d)`. Token $w$ at place $p$ (from 0):

$$x = \frac{E_w + P_p}{\|E_w + P_p\|}$$

**Query:** exactly $N_q$ tokens: cut longer ones, pad shorter ones with `[MASK]` at the end. **All** take part, `[MASK]` and punctuation too.

**Document:** encode the whole text, then drop vectors of punctuation tokens.

$$S(D) = \sum_{i=1}^{N_q} \max_{x \in D} \ q_i \cdot x$$

Return the `k` highest scores, best first; tie: smaller document number. A document with no stored vector is never returned, so there can be fewer than `k`.

Do not change the inputs.
