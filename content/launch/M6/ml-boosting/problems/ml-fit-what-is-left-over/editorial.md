## Problem

**Start from the mean and mend the guess `M` times, each time with the one cut that explains the leftovers best.**

```text
Input       Output
1           2.875000000 4.041666667 8.541666667
4 3 3 0.5
3 1 4 2
9 2 9 4
0 2 3
```

Two rounds use the cut 2.5. By then the farm with rain 1 is the worst, so round 3 cuts at 1.5 and gives three different guesses.

## Understand The Problem

- The leftovers of the training farms and the answers for the asked farms move by the same rule.
- A question equal to the cut belongs to the left side.
- Only a part of the mean, the rate, is added in each round.

> **Note:** The guess is a sum of many one-cut steps. Together they can bend up and down, which no single cut can do.

## Coming Up With The Solution

### Example 1: three farms

Rain 1, 2, 3 and yield 0, 0, 6, rate 0.5. The mean is 2, the leftovers -2, -2, 4. The cut 2.5 leaves nothing over: means -2 and 4. The guess becomes 1, 1, 4, and the next leftovers are -1, -1, 2.

**Why this example?** With rate 0.5 exactly half of the leftovers remains, which is easy to check.

### Brute force

Try each cut and add up both sides again. With 20,000 farms and 1,000 rounds this is about 400 billion steps.

### Optimal

Sort by rain once. In a round, a running sum of the leftovers gives the left sum for every cut, and the total minus it gives the right sum. The squares that remain are the sum of all squares minus each side's sum squared over its count. Look only where the rain changes, take the first cut close enough to the best, and move both sides by the rate times their mean.

## Writing The Solution

Read the input, call `fit_leftovers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + M (n + q)) and the extra space is O(n + q).

Common mistake: Taking the full mean off the leftovers but adding only a part to the answer. The training guess and the real guess must be the same function.

**Fit what is left, add a little of it, look again.**
