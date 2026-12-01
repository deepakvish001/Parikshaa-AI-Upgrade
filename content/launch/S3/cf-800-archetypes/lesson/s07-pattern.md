When no family fits, make the problem small: solve n = 1, 2, 3, 4, 5, tabulate, and look for the rule.

Example: how many pairs (a, b) of positive integers have a < b and a + b = n?

| n | pairs | count |
|---|---|---|
| 3 | (1, 2) | 1 |
| 4 | (1, 3) | 1 |
| 5 | (1, 4), (2, 3) | 2 |
| 6 | (1, 5), (2, 4) | 2 |
| 7 | (1, 6), (2, 5), (3, 4) | 3 |

The guess: (n − 1) / 2, rounded down. The **proof**: a decides the pair, because b = n − a. We need a ≥ 1 and a < n − a, so 1 ≤ a < n / 2, and there are (n − 1) / 2 such a, rounded down. Now the guess is a fact.

The table has 5 rows; the tests go up to 10^9. A proof is often 2 lines, and writing it often finds where the guess is wrong.

The method:

1. Get small answers by hand or with a 10-line brute force.
2. Guess a rule that fits.
3. Prove it, or at least compare it with the brute force for every n up to 1000.
4. Only then submit the fast version.

Step 3 is not optional; the misconception section shows why.
