## Problem

**Choose weights that differ by more than `d`, and earn the most from their sacks.**

```text
Input             Output
8 2               20
4 1 6 4 3 7 4 2
```

With d = 2 the money per weight from 1 to 7 is 1, 2, 3, 12, 0, 6 and 7. Choosing weights 1, 4 and 7 earns 20.

## Understand The Problem

- A sack earns its own weight.
- Selling a sack of weight w blocks the other weights from w - d to w + d.
- Sacks of equal weight never block each other, so sell all sacks of a chosen weight.

> **Note:** The order of the sacks does not matter at all. What matters is the total for each weight.

## Coming Up With The Solution

### Example 1: weights 2, 3, 3, 5 with d = 1

The money for weights 2, 3 and 5 is 2, 6 and 5. The best up to 2 is 2. Up to 3 it is max(2, 0 + 6) = 6, and it stays 6 at 4. At weight 5 it is max(6, best up to 3 + 5) = 11.

**Why this example?** Weights 3 and 5 are far enough apart, but 2 and 3 are not, so the table must choose between them.

### Brute force

Try every set of different weights and check the rule. With thousands of different weights the number of sets is astronomical.

### Optimal

Add the money of equal weights into one cell. Go from weight 1 upward. Either skip w and keep `best[w-1]`, or sell it and add `money[w]` to `best[w-d-1]`, which is 0 when w is at most d. Weights with no sack have money 0, so gaps need no special care.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grain-sack-rival-weights-run]]

The time complexity is O(n + m), m is the largest weight and the extra space is O(m).

Common mistake: comparing a weight only with the previous different weight, when several earlier ones can be within d.

**Group equal values first, then ask how far back the last choice can be.**
