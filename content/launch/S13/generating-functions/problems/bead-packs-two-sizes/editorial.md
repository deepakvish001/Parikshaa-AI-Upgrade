## Problem

**Count the sets of beads with total weight n in which every weight has a number of beads that packs of a and b can make.**

```text
Input   Output
1       2
9 2 5
```

The total 9 is odd, so one pack of 5 must be there. The other 4 grams come from packs of 2: two packs of weight 1, or one pack of weight 2, which makes 2 collections.

## Understand The Problem

- Weights have no upper limit except `n`.
- Only the number of beads of each weight counts, not the packs.
- `a` and `b` may be equal or may share a factor.

> **Note:** Each question has its own `n`, `a` and `b`, but one table of partitions serves all of them.

## Coming Up With The Solution

### Example 1: n = 6 with packs of 2 and 3

Pack choices: 2i + 3j = 6 gives i = 3, j = 0 with P(3) = 3 and i = 0, j = 2 with P(2) = 2, so 5. The correction takes away 1 for lcm 6. The answer is 4.

**Why this example?** Six beads of weight 1 can be bought in two ways, so the correction is easy to see.

### Brute force

Go through the weights and choose an allowed number of beads. For n = 200000 that is billions of steps.

### Optimal

One weight has the series (1 - y^L) / ((1 - y^a)(1 - y^b)), where L = lcm(a, b): it holds each possible number once. With y = x^w and all w, the product is P(x^a) P(x^b) / P(x^L), where P counts partitions. The series 1/P has terms only at k(3k ± 1)/2, with signs. The same fact builds the table P. Then for each such term add the products P(i) P(j) with ai + bj equal to the rest.

## Writing The Solution

Read the input, call `countCollections`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-packs-two-sizes-run]]

The time complexity is O(n√n) and the extra space is O(n).

Common mistake: using only the first correction term. Two different weights can both have swapped packs, so all terms are needed.

**Factor the series of one part, and the infinite product falls into known pieces.**
