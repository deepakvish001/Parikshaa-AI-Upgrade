A sweet shop has n boxes of ladoos, numbered from 0 to n − 1. Box i holds c[i] ladoos. The shop packs ladoos in trays of exactly k, and a tray must be full. A customer may buy any **non-empty set of boxes**, but only if all its ladoos fill whole trays, with none left over.

**Count the non-empty sets of boxes whose total number of ladoos is a multiple of k.**

The input is n and k on the first line, then the n numbers c[0] to c[n − 1] on the second line. 1 ≤ n ≤ 20, 1 ≤ k ≤ 10^9 and 1 ≤ c[i] ≤ 10^9. Print 1 number.

For `4 7` and the boxes `4 3 10 7`, print 5. The sets are {4, 3}, {7}, {4, 10}, {4, 3, 7} and {4, 10, 7}: their totals are 7, 7, 14, 14 and 21. For `3 5` and `5 10 15`, every 1 of the 7 non-empty sets works, so print 7.

Use this chapter's tool. Let box i be bit i, and fill `sum[m]` for every mask m from 1 to 2^n − 1 with 1 step each: `low = m & -m`, then `sum[m] = sum[m ^ low] + c[i]` where i is the index of low. Count the masks with `sum[m] % k == 0`. A total can reach 20 · 10^9 = 2 · 10^10, past 2^31 − 1, so keep the sums in `long long`. The starter reads the input; replace the line that prints 0.
