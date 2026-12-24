## Problem

**Choose weights so that no two differ by 1, and earn the most from their sacks.**

```text
Input             Output
8                 16
3 2 4 3 2 3 6 1
```

The money per weight from 1 to 6 is 1, 4, 9, 4, 0 and 6. Choosing weights 1, 3 and 6 earns 16.

## Understand The Problem

- A sack earns its own weight.
- Selling one sack of weight w blocks only w - 1 and w + 1.
- So it is free to sell all sacks of a chosen weight.

> **Note:** The order of the sacks does not matter at all. What matters is the total for each weight.

## Coming Up With The Solution

### Example 1: weights 1, 2, 2, 3

The money per weight is 1, 4 and 3. The best after weight 1 is 1, after weight 2 it is 4, and after weight 3 it is max(4, 1 + 3) = 4.

**Why this example?** The two sacks of weight 2 are worth as much as the sacks of weights 1 and 3 together.

### Brute force

Try every set of different weights and check the rule. With thousands of different weights the number of sets is astronomical.

### Optimal

Add the money of equal weights into one cell. Now it is a row of cells where neighbouring cells cannot both be taken. Go from weight 1 upward and keep `max(best[w-1], best[w-2] + money[w])`. Weights with no sack have money 0, which separates far-apart groups correctly.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grain-sack-rival-weights-run]]

The time complexity is O(n + m), m is the largest weight and the extra space is O(m).

Common mistake: treating the next weight in the sorted list as a neighbour even when it is far away.

**Group equal values first, and a new problem often becomes an old one.**
