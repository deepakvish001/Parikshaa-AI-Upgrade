## Problem

**Find the total of two pieces that the most pairs give, and how many pairs give it.**

```text
Input       Output
5           5 4
2 3 2 4 3
```

The weights are two 2s, two 3s and one 4. Total 5 comes from 2 × 2 = 4 pairs. Total 6 comes from 2 pairs of 2 and 4 and 1 pair of 3 and 3. No total beats 4.

## Understand The Problem

- A pair is two different pieces, so equal weights still count separately.
- The sum of all weights is small, even when there are many pieces.
- The number of pairs can be near 10^10, which needs a 64-bit integer.

> **Note:** Pieces of the same weight are interchangeable. Only how many there are of each weight matters.

## Coming Up With The Solution

### Example 1: many ones and a few others

Take weights 1, 1, 1, 2, 2. There are three 1s and two 2s. Total 2 has 3 × 2 / 2 = 3 pairs. Total 3 has 3 × 2 = 6 pairs. Total 4 has 1 pair. The answer is 3 with 6 pairs.

**Why this example?** It shows both formulas: one for equal weights and one for different weights.

### Brute force

Trying every pair of pieces costs about 2·10^10 steps for 2·10^5 pieces, which is far too slow.

### Optimal

Different weights add to at most 400000. If there are d of them, their sum is at least d(d+1)/2, so d is below 900. Count every weight. For each pair of different weights add the product of the counts to their total. For one weight with itself add c(c-1)/2. That is about 400000 pairs of weights. Then scan the totals from small to large and keep the first best one.

## Writing The Solution

Read the input, call `commonWeight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-meteorites-most-common-wei-run]]

The time complexity is O(n + S), S is the sum of all weights and the extra space is O(S).

Common mistake: storing the pair counts in a 32-bit integer, or counting a piece as a partner of itself.

**A small total means few different values.**
