## Problem

**Find the expected prize after k tickets are drawn and the two extreme ones are struck out.**

```text
Input        Output
5 4          3
1 2 4 7 11
```

From 1, 2, 4, 7, 11 we draw 4. Leaving out each number once gives the prizes 3, 3, 5, 2 and 2, so the average is 3.

## Understand The Problem

- Exactly one smallest and one largest ticket are removed.
- The rest is k - 2 tickets, and the prize is their spread.
- With k = 3 the prize is always 0.

> **Note:** A spread is the sum of the sorted steps that lie inside it.

## Coming Up With The Solution

### Example 1: four sorted numbers with k = 4

Take 2, 3, 8, 9 with k = 4. Only one set exists. After striking out 2 and 9, the prize is 8 - 3 = 5. Only the step from 3 to 8 has two tickets on each side.

**Why this example?** It shows that the outer steps never count.

### Brute force

Try every set of k tickets. For large n the number of sets is astronomical.

### Optimal

Sort the numbers. The step between positions i and i+1 is inside the prize when at least 2 drawn tickets are below it and at least 2 above. Take all C(n,k) sets and remove those with 0 or 1 below, and those with 0 or 1 above. With k at least 3 these two groups never overlap. Add width times good sets, then divide by C(n,k).

## Writing The Solution

Read the input, call `expectedPrize`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-prize-after-striking-e-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: striking out every copy of the smallest number, or forgetting the case of exactly one ticket on a side.

**Do not follow the sets; ask each sorted step how many sets use it.**
