A small **draft** model guesses the next `k` tokens one after another. Then the big model checks all of them in one call. It keeps the guesses up to the first refusal, and always adds **one token of its own** after the last kept guess.

Text comes in `M` kinds. For kind `m`, `A[m, j]` is the chance that guess `j + 1` is kept, **given that all the guesses before it were kept**. After a refusal nothing later counts.

One round with `k` guesses takes this much time:

$$T_k = 1 + k \cdot c + k \cdot v$$

Here `c` is one step of the draft model and `v` the extra work of the big model per guess. Plain decoding is `k = 0`: one token in time 1.

For one kind, the **speed-up** of `k` is the expected number of tokens of a round divided by `T_k`.

The server may also use **one shared `k`** for everything. `share[m]` is a positive whole number: out of `sum(share)` tokens written, `share[m]` belong to kind `m`. The shared speed-up is the time plain decoding needs for all these tokens, divided by the time needed with `k` guesses in every round. A kind that writes $E$ tokens a round on average needs $T_k / E$ time for each token.

**Write `best_guess_counts(A, share, c, v)`.** `A` has shape `(M, K)`. Every `k` from 0 to `K` may be used. Return four things: an integer array with the best `k` of each kind, a float array with those speed-ups, the best shared `k`, and its speed-up. Speed-ups that differ by at most `1e-9` count as equal: take the **smallest** `k` whose speed-up is at least the best one minus `1e-9`. Do not change the inputs.

This is arithmetic about a server; no model runs here.
