**Choose offers so that every laboratory sends as many samples as it receives, and the profit is as large as possible.** There are `n` laboratories and `m` offers. Offer `i`: laboratory `u[i]` sends one sample to `v[i]`, and the sponsor pays `w[i]` rupees. A negative `w[i]` means the laboratories pay the sponsor. Each offer is accepted once or refused.

A laboratory `j` that sends `x` samples and receives `x` samples has a handling cost of `h[j] · x · x` rupees.

Profit = sum of `w` over accepted offers minus all handling costs. Accepting nothing is allowed and gives `0`.

Write `bestSwaps(h, offers)` (in Python and C: `best_swaps`) that returns the largest profit.
