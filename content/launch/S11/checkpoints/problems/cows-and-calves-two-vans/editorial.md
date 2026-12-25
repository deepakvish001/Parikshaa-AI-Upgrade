## Problem

**Count the ways to send the lighter animals in one van without separating any pair, and find the most even such way.**

```text
Input            Output
5 1              2 1
50 20 30 20 90
1 3
```

Sorted, the weights are 20, 20, 30, 50, 90. The pair is 30 and 50, so no cut may fall between them. No cut can fall between the two 20s either. That leaves the cut after 2 animals and the cut after 4.

## Understand The Problem

- A limit only decides where the sorted line is cut, so there are at most `n - 1` ways.
- Animals of equal weight always travel together.
- A pair is separated when the cut falls between its two weights.

> **Note:** Weights may be up to 10^9, so work with positions in the sorted line and not with every possible limit.

## Coming Up With The Solution

### Example 1: one pair that reaches far

Take weights 1, 2, 3, 4, 5 with the pairs (1, 4) and (2, 3). After the first animal the running maximum is 4, and the next weight is 2, so no cut. The same after two and three animals. After four animals the maximum is still 4 and the next weight is 5, so this is the only good way.

**Why this example?** One far pair blocks several cuts, although the other pair is short.

### Brute force

Try every weight as the limit and check every pair. With 10^5 different weights and 10^5 pairs that is 10^10 checks.

### Optimal

Give each animal a reach: the largest weight among itself and its partners. Sort the animals by weight and keep the maximum reach of the first part. The cut after this part is good exactly when the next animal is heavier than that maximum. This one test covers both rules, because it also refuses a cut between equal weights.

## Writing The Solution

Read the input, call `splitWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cows-and-calves-two-vans-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: Writing `>=` in the test. Then two animals of the same weight can be put into different vans.

**To keep pairs on one side of a cut, carry how far the left side still reaches.**
