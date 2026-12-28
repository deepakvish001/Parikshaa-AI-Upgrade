## Problem

**Add up the points of the shown pickles with less weight for lower places, and compare the sum with the best order possible.**

```text
Input                  Output
1                      7.630930 1.000000
2 3 2                  2.892789 0.796708
0.9000 0.4000 0.7000
0.6000 0.8000 0.1000
3 0 1
2 1 0
```

Search 2 of sample 1 shows grade 1 above grade 2. That gives 2.892789 instead of 3.630930, so NDCG is 0.796708.

## Understand The Problem

- `scores` decides the order, `grades` decides the points.
- Equal scores keep the smaller column first.
- With `k` above `m` every pickle is counted.

> **Note:** The points grow fast: grade 5 is worth 31 and grade 1 only 1. One great pickle on top beats many fair ones.

## Coming Up With The Solution

### Example 1: three pickles

Shown grades 0, 2, 1 with k = 3. DCG is 0 + 3/1.584963 + 1/2 = 2.392789. The ideal 2, 1, 0 gives 3 + 0.630930 = 3.630930. NDCG is 0.659002.

**Why this example?** A single bad pickle on top pushes every good one a place down.

### Brute force

Sort every search with a loop and add term by term. For 60,000 pickles in 5,000 searches Python spends its time in thousands of small sorts and sums.

### Optimal

The divisor depends only on the place, so one row of weights is enough. Sort all rows together by the negative score with a stable sort and carry the grades along. Which order is ideal? If a smaller grade stands above a larger one, a swap never lowers the sum, so falling grades are best. Cut both at k and multiply by the weights. Divide only where the ideal is above 0.

## Writing The Solution

Read the input, call `order_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q m log m) and the extra space is O(q m).

Common mistake: Taking the ideal from the k shown pickles. Then a page that hides the best pickle can still get 1.

**The order is judged against everything the shop could have shown.**
