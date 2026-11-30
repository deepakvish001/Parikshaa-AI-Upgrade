Gupta ji runs a mithai shop near the railway station. Every evening his niece Nisha checks the day's ledger. It has `n` entries in rupees: a sale is a positive number, a refund or a loss is a negative number, and a cancelled bill is `0`.

Tonight the cash box does not match the ledger: it is off by exactly `k` rupees. Nisha thinks a group of entries was missed. Before she hunts for it, she wants to know how many groups could explain the gap.

A **group** is any subset of the entries: any choice of entries, each entry used at most once. Two groups are different if they choose different entries, even when the numbers in them are equal. The empty group (no entries) has sum `0`, so it counts when `k = 0`.

**Print how many groups of entries have a sum of exactly `k`.**

Write a function `countTarget(a, k)` (in Python and C: `count_target`). With `n` up to 40 there are up to `2^40 ≈ 1.1 · 10^12` groups, far too many to try one by one. So split the ledger into two halves:

- write a recursive function `collectSums(a, i, end, sum, out)` (in Python and C: `collect_sums`) that picks or skips each of `a[i..end-1]` and stores the sum of every subset of that half, the empty one too;
- every group is a part from the left half plus a part from the right half, so for each left sum `s` count the right sums equal to `k - s`.

The answer can be as big as `2^40`, and the sums can reach `4 · 10^10`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
