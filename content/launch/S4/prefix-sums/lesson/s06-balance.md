Many problems are prefix sums in disguise. 2 shapes come up again and again.

**Equilibrium index.** You have weights in a row. Find a position `i` where the total on its left equals the total on its right. The value at `i` itself is on neither side.

The slow way adds up both sides for every `i`: O(n²). The fast way uses 1 fact: `left + a[i] + right = total`. So compute `total` once. Then walk from left to right and keep `left`, the sum before `i`. At each step, `right = total - left - a[i]`. If `left == right`, you found it. If not, add `a[i]` to `left` and move on. That is O(n) time and O(1) extra memory. You do not even build the `pre` array: `left` is the prefix sum, kept in 1 variable.

Take 7 boxes with weights 2, 7, 1, 6, 3, 5, 2. The total is 26. At box 4 (weight 6), the left side is 2 + 7 + 1 = 10 and the right side is 3 + 5 + 2 = 10. Box 4 is the answer.

**Balance.** Money goes in and out of a canteen card: +50, -20, -40, +30, -25, +10. The balance after each day is a prefix sum: 50, 30, -10, 20, -5, 5. Now the questions are easy:

- When did the balance first go below zero? On day 3.
- What is the lowest balance? It is -10. So the card needs at least 10 at the start to never go below zero.
- Did the card end where it started? Only if the last prefix is 0.

The same idea checks brackets. Count `(` as +1 and `)` as -1. A string of brackets is balanced when no prefix goes below 0 and the last prefix is 0.

1 more shape comes in the next chapters. 2 equal prefix sums, `pre[i] == pre[j]`, mean that the part between them sums to 0. With a hash map of the prefixes seen so far, that finds "a subarray with sum 0" or "a subarray with sum k" in O(n).

**Worked example 3** finds the equilibrium box, then walks the canteen card day by day.
