## Problem

**Add up the squared distances to each depot's mean, and compare them with the squared distances to one common mean.**

```text
Input     Output
1         2.000000 2.000000
4 2 2     4.000000 0.955056
0 0
2 0
10 1
10 3
0 0 1 1
```

Each depot costs 2, so the whole bill is 4; one depot in the middle would cost 89, and 1 - 4/89 is 0.955056.

## Understand The Problem

- The depots are not in the input: each is the mean of its own stalls.
- The bills come in the order of the depot numbers, idle ones too.
- The common middle is the mean of all stalls, not the mean of the depots.

> **Note:** The share always grows or stays when a group is split, and it is 1 when every stall has its own depot. So a high share alone does not say that a grouping is good.

## Coming Up With The Solution

### Example 1: four stalls on a road

Stalls 0, 2, 7 with owner 0 and 11 with owner 1. The depots are 3 and 11. Bills: 9 + 1 + 16 = 26 and 0. The middle is 5, T = 25 + 9 + 4 + 36 = 74. R = 1 - 26/74 = 0.648649.

**Why this example?** The groups have different sizes, so the mean of the depots, 7, is not the middle 5.

### Brute force

For each depot collect its stalls, find their mean and add the squares. That walks through all stalls once for each of the `k` depots.

### Optimal

Sum the rows by owner and divide by the counts, with an empty count treated as 1. Then `centre[owner]` lines up every stall with its own depot, and `np.bincount` with weights adds the squared gaps by owner. The total needs one more mean.

## Writing The Solution

Read the input, call `travel_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d + k d) and the extra space is O(n d + k d).

Common mistake: Testing `T == 0`. The mean of equal decimals can be off in the last digit, so T becomes a tiny number and the division gives nonsense. Compare the rows instead.

**Scatter inside the groups over scatter of all, taken from one.**
