## Problem

**Find the exact mean and standard deviation of average precision when the order inside each tie group is random.**

```text
Input   Output
2       91.666666667 8.333333333
2       0.000000000 0.000000000
1 2
1 1
1
2
0
```

In case 1 only the last two places are open, so two orders exist, with AP 100 and 83.33: mean 91.67 and spread 8.33.

## Understand The Problem

- Groups come best score first, and only the order inside a group is random.
- Every hit adds the precision at its own place.
- The spread divides by the number of orders, not by one less.

> **Note:** Two models that differ by less than this spread may differ only by the sorting routine. Coarse scores (8-bit models, small trees) make ties common.

## Coming Up With The Solution

### Example 1: three players, one hit

The hit is at place 1, 2 or 3 with chance 1/3, so AP is 100, 50 or 33.33. The mean is 61.11, the variance (38.89^2 + 11.11^2 + 27.78^2) / 3 = 802.5, and the spread 28.33.

**Why this example?** Even the mean is not the middle of best and worst, which is 66.67.

### Brute force

List all ways to place the hits. Twenty players with ten hits already have 184,756 of them.

### Optimal

By linearity the mean is a sum over places. Place `i` of a group holds a hit with chance r/g; then `(i-1)(r-1)/(g-1)` hits stand before it on average, plus itself and those of earlier groups. For the variance, groups are independent. Inside a group take two places i < j that hold hits, `A` hits before the first and `B` between. The means of A, A², and AB come from drawing without replacement. The mean product is `P(i) + j Q(i)`, so running sums of P/place and Q/place finish all pairs in one pass.

## Writing The Solution

Read the input, call `tied_precision`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Treating the places as independent. Hits are shared out: one here means one less there.

**Means add always; variances add only between groups that do not talk to each other.**
