Late-interaction (ColBERT jaisa) search engine banao jo har token ka ek vector rakhta hai, bade inputs par bhi tez.

**Teen functions likho:**

- `encode(tokens, E, P)`: ek text ke unit vectors, `(len(tokens), d)`.
- `build_index(docs, E, P, punct)`: `docs` 1-D arrays ki list, `punct` 1-D. `vectors` `(S, d)`, document ke baad document saare stored vectors, aur `owner` `(S,)` return karo.
- `search(vectors, owner, query, E, P, nq, k)`: document numbers aur unke scores return karo.

Tokens 0 se $V - 1$; har vector ki length 1 hai, aur token 0 `[MASK]` hai, diye text mein kabhi nahi. Kuch punctuation hain. `E` `(V, d)`, `P` `(M, d)`. Jagah $p$ (0 se) par token $w$:

$$x = \frac{E_w + P_p}{\|E_w + P_p\|}$$

**Query:** theek $N_q$ tokens: lambi kaato, chhoti ke aakhir mein `[MASK]` bharo. **Saare** score mein, `[MASK]` aur punctuation bhi.

**Document:** poora text encode karo, phir punctuation tokens ke vectors hata do.

$$S(D) = \sum_{i=1}^{N_q} \max_{x \in D} \ q_i \cdot x$$

Sabse bade `k` scores, best pehle; tie: chhota document number. Bina stored vector wala document kabhi return nahi hota, isliye `k` se kam ho sakte hain.

Inputs ko mat badalna.
