## Problem

**Price a list of chances in two ways and name the row that hurts the log loss most.**

```text
Input                  Output
1                      0.414932 0.136667 2
3 0.001000
0.9000 0.2000 0.4000
1 0 1
```

Row 2 gave only 0.4 to what happened, less than the 0.9 and 0.8 of the others, so it is the dearest, and it makes most of both means.

## Understand The Problem

- The log loss uses clipped chances, the Brier score uses the chances as given.
- The index counts from 0, and the smallest one wins a tie.

> **Note:** A Brier score of 0.25 and a log loss of 0.693 are what you get by always saying 0.5. A useful app must be below both.

## Coming Up With The Solution

### Example 1: two weeks in one field

Chances 0.8 and 0.1, and the pest came both times, `eps` 0.001. What happened got 0.8 and 0.1. The log prices are 0.223144 and 2.302585, mean 1.262864. The squared gaps are 0.04 and 0.81, mean 0.425. Row 1 is the dearest.

**Why this example?** The second row is 20 times as dear by squares, but only about 10 times by logs: the two prices are not copies of each other.

### Brute force

Walk over the rows in a Python loop. The step count is fine even for 50,000 rows, but each step is slow, and every price needs its own branch.

### Optimal

The key is the chance given to what happened. Clip a copy of `prob`, then one condition picks the clipped chance or one minus it for all rows together. Minus the mean of the logarithms is the log loss. The logarithm keeps order, so the dearest row has the smallest such chance; rounding to 9 decimals makes 0.3 and one minus 0.7 equal, and the first smallest is the answer.

## Writing The Solution

Read the input, call `price_of_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Clipping only near 0. A chance of exactly 1 for a pest that did not come then takes the logarithm of 0.

**Say 0 or 1 only when you can pay any price for being wrong.**
