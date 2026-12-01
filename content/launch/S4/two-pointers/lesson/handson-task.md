A vegetable seller at a sabzi mandi has `n` bags of onions. A hotel wants exactly `x` grams, and it takes exactly 2 bags. In how many ways can the seller pick 2 different bags whose weights add up to `x`?

Read `n` and `x` on the first line (1 ≤ n ≤ 2 · 10^5, 2 ≤ x ≤ 2 · 10^9). Then read `n` weights `a[1..n]` (1 ≤ a[i] ≤ 10^9), in **any order**. Print 1 number: how many pairs `i < j` have `a[i] + a[j] = x`. Print 0 if there is none.

Bags are different even when their weights are the same. So 3 bags of 500 grams make 3 pairs for `x = 1000`.

Watch 3 things: the bags are not sorted, many bags can share a weight, and the answer can pass 2^31 - 1.

For `7` bags `400 250 600 750 500 500 300` and `x = 1000`, the pairs are 250 + 750, 400 + 600 and 500 + 500, so print `3`. For `5` bags `4 6 6 4 5` and `x = 10`, each of the 2 bags of 4 pairs with each of the 2 bags of 6, so print `4`.
