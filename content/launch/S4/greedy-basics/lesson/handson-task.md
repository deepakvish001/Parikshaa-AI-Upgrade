A dabbawala team in Mumbai has n bicycles and 2n tiffin crates. Each bicycle carries **exactly 2** crates, and every crate goes on some bicycle. A bicycle's load is the total weight of its 2 crates. The rider with the heaviest load is the slowest, so the team wants that load as small as possible. **Print the smallest possible weight of the heaviest bicycle.**

The input is n on the first line and the 2n crate weights, in grams, on the second. 1 ≤ n ≤ 10^4, and every weight is an integer from 1 to 10^9. Print 1 integer. Note that 2 crates can weigh up to 2 · 10^9 grams, which does not fit in a 32-bit `int`.

For n = 3 and the weights `700 1500 1200 400 900 1100`, print `2000`. Sorted, the weights are `400 700 900 1100 1200 1500`. Pairing the lightest with the heaviest gives 400 + 1500 = 1900, 700 + 1200 = 1900 and 900 + 1100 = 2000. Pairing neighbours instead would put 1200 and 1500 together, a load of 2700.

Do it with the lesson's tools: sort, then pair from the ends, and take the largest pair sum. Before you code, convince yourself with an exchange: if the lightest crate is paired with some x and the heaviest with some y, swapping to (lightest, heaviest) and (x, y) never makes the larger of the 2 loads bigger. The starter reads the input; replace the line that prints 0.
