## Problem

**For five losses, find the direction each row wants its guess to move and the best single step for every leaf.**

```text
Input            Output
2                1.000000 1.000000 -1.000000 1.000000 0.000000
absolute 0 5 2   2.500000 -2.000000
10 12 7 20 9     0.000000 0.750000 0.750000 0.750000
8 9 9 10 9       3.000000
0 0 1 0 0
pinball 75 4 1
5 6 8 14
5 5 5 5
0 0 0 0
```

In case 1 the gaps of leaf 0 are 0, 2, 3 and 10. Two lie below 2.5 and two above, so moving away from the middle helps nobody. The far value 10 does not matter.

## Understand The Problem

- The pull is minus the slope, so its sign says which way the guess must go.
- The pull and the step are two answers: only for `squared` is the step the mean of the pulls.
- A leaf without rows still needs its 0.

> **Note:** Only two small parts depend on the loss. The rest of boosting is the same for prices, chances and quantiles.

## Coming Up With The Solution

### Example 1: three farms in one leaf

Gaps 1, 2 and 9. Squared gives 4. Absolute gives 2. Pinball with 80 percent needs rank 3 of 3, so 9. Huber with 1 starts at 2, cuts -1, 0 and 7 to -1, 0 and 1, and stays at 2.

**Why this example?** One large gap shows how differently the losses listen to it.

### Brute force

Scan all rows once for each leaf. With 25,000 rows and 10,000 leaves that is 250 million checks.

### Optimal

All pulls are one array formula. For the steps, sort by leaf and then by gap, so each leaf is a block. The middle ranks give the median, and rank `ceil(p * size / 100)` gives the smallest best pinball step. Means and the logistic sums come from adding by leaf number.

## Writing The Solution

Read the input, call `one_round`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n + L).

Common mistake: Using the mean of the pulls as the step for every loss. For `absolute` it would always stay between -1 and 1, however far the guesses are.

**The slope tells the tree where to go; the loss itself tells each leaf how far.**
