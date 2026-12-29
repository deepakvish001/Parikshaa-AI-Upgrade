**For each question, find the least total loss using at most `k[j]` trips.** `n` trees stand in a row; tree `i` needs exactly `a[i]` baskets of compost.

One trip picks a first and last tree (possibly the same) and leaves **exactly one basket at every tree from the first to the last**, skipping none. Trips may overlap.

Every missing or extra basket at tree `i` costs `w[i]` rupees.

The `q` questions are independent; each starts with no compost.

Write `leastLosses(n, a, w, k)` (in Python and C: `least_losses`) that gives the answers in order.
