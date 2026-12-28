A small, fast model guesses the next `k` tokens; the big model then looks at all of them in one call. Some guesses are kept, and the first bad one is replaced. Done right, the text has exactly the chances of the big model alone.

There are `B` separate requests over a vocabulary of `V` tokens. For each request and each position $i$ (from 0):

- $p_i$ are the big model's chances. They come as whole-number **weights** `P[b, i]`; divide by the sum of the row. There are `k + 1` such rows.
- $q_i$ are the small model's chances, from `Q[b, i]` in the same way. There are `k` rows.
- `guess[b, i]` is the token $x_i$ the small model drew from $q_i$; its weight in `Q` is never 0.
- `u[b, i]` is a random number from 0 up to, but not equal to, 1.

Go through the positions in order. Guess $x_i$ is **kept** when

$$u_i < \min\left(1, \frac{p_i(x_i)}{q_i(x_i)}\right)$$

At the first guess that is not kept, stop; all later guesses are thrown away. One more token is then drawn:

- After a refusal at position $i$, from the **leftover** $\max(p_i(j) - q_i(j), 0)$ over all tokens $j$, divided by its sum.
- If all `k` guesses were kept, from the last row $p_k$.

This draw uses the number `r[b]`: take the first token whose running sum of chances (from token 0 on, itself included) is **greater than** `r[b]`.

**Write `check_guesses(P, Q, guess, u, r)`.** The shapes are `(B, k + 1, V)`, `(B, k, V)`, `(B, k)`, `(B, k)` and `(B,)`. Return three arrays of shape `(B,)`: how many guesses were kept, the token drawn at the end, and the chance that token had in this last draw.

All models are simulated by the given tables. Do not change the inputs.
