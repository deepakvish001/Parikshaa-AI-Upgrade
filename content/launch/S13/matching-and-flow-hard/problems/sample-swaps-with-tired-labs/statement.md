`n` laboratories test each other's crystal samples. There are `m` offers. Offer `i` says: laboratory `u[i]` sends one sample to laboratory `v[i]`, and the sponsor pays `w[i]` rupees for it. If `w[i]` is negative, the laboratories pay that money to the sponsor instead. Each offer can be accepted once or refused.

To be fair, every laboratory must send exactly as many samples as it receives.

Handling samples makes a laboratory tired, and the cost grows fast. A laboratory `j` that sends `x` samples and receives `x` samples has a handling cost of `h[j] · x · x` rupees.

The profit is the sum of `w` over the accepted offers, minus the handling costs of all laboratories.

**Choose which offers to accept, so that every laboratory is fair and the profit is as large as possible. Find this largest profit.** Accepting no offer is allowed and gives profit `0`.

Write the function `bestSwaps(h, offers)` (in Python and C: `best_swaps`) that returns the largest profit.
