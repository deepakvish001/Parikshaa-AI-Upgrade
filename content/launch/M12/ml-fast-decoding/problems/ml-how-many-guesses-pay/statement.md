Find the number of guesses `k` with the best speed-up in speculative decoding.

A **draft** model guesses `k` tokens; the big model checks them in one call, keeps them up to the first refusal, and always adds **one token of its own**.

For each of `M` text kinds, `A[m, j]` is the chance guess `j + 1` is kept, **given all earlier ones were kept**. A round with `k` guesses takes

$$T_k = 1 + k \cdot c + k \cdot v$$

`c` is a draft step, `v` the big model's extra work per guess. Plain decoding is `k = 0`: one token in time 1. A kind's **speed-up** is expected tokens per round divided by `T_k`.

**One shared `k`** is also possible. `share[m]` is a positive whole number: of `sum(share)` tokens written, `share[m]` are of kind `m`. The shared speed-up is plain decoding's time for all these tokens divided by the time with `k` guesses every round. A kind writing $E$ tokens a round needs $T_k / E$ per token.

**Write `best_guess_counts(A, share, c, v)`.** `A` has shape `(M, K)`; `k` runs from 0 to `K`. Return: an integer array of each kind's best `k`, a float array of those speed-ups, the best shared `k`, and its speed-up. Speed-ups within `1e-9` are equal: take the **smallest** `k` whose speed-up is at least the best minus `1e-9`. Do not change the inputs.
