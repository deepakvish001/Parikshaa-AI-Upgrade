Check a small model's guesses against the big model so the text has exactly the big model's chances (speculative sampling).

There are `B` requests over a vocabulary of `V` tokens. For each request and position $i$ (from 0):

- $p_i$ are the big model's chances, as whole-number **weights** `P[b, i]`; divide by the row sum. There are `k + 1` such rows.
- $q_i$ are the small model's chances, from `Q[b, i]` likewise. There are `k` rows.
- `guess[b, i]` is the token $x_i$ drawn from $q_i$; its weight in `Q` is never 0.
- `u[b, i]` is a random number from 0 up to, but not equal to, 1.

Go through the positions in order. Guess $x_i$ is **kept** when

$$u_i < \min\left(1, \frac{p_i(x_i)}{q_i(x_i)}\right)$$

At the first guess not kept, stop; later guesses are thrown away. One more token is then drawn:

- after a refusal at position $i$, from the **leftover** $\max(p_i(j) - q_i(j), 0)$ over all tokens $j$, divided by its sum;
- if all `k` guesses were kept, from the last row $p_k$.

This draw uses `r[b]`: take the first token whose running sum of chances (from token 0, itself included) is **greater than** `r[b]`.

**Write `check_guesses(P, Q, guess, u, r)`.** Shapes: `(B, k + 1, V)`, `(B, k, V)`, `(B, k)`, `(B, k)` and `(B,)`. Return three arrays of shape `(B,)`: how many guesses were kept, the token drawn at the end, and its chance in that last draw. Do not change the inputs.
