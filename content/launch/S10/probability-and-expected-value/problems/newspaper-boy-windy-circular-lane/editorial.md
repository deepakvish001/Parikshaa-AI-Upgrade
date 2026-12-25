## Problem

**Find the expected time until the random walk has visited every subscriber.**

```text
Input      Output
4 0 75 2   598946616
1 3
```

In sample 1 the first stop costs 1 minute and the second 16/5 on average.

## Understand The Problem

- A step goes ahead with chance `p` percent, otherwise back.
- A subscriber at the start is served at once.
- The lane length is huge, the number of subscribers is small.

> **Note:** The walk cannot jump, so the visited houses are always one arc.

## Coming Up With The Solution

### Example 1: one target on each side

Take p = 75 and targets 1 step back and 1 step ahead. The walk ends in 1 minute, ahead with chance 3/4. With r = 1/3 the formula gives (1 − 1/3)/(1 − 1/9) = 3/4.

**Why this example?** These two facts replace all the houses between two targets.

### Brute force

One equation for every house and set of served subscribers. Both numbers are far too big here.

### Optimal

Add start as a point and sort the k points. The served points are a block in circular order, and the boy is at one of its ends. The next new point is just left or just right of the block. Let them be a steps back and b steps ahead, one of them across the block, and r = (100−p)/p. He reaches the front one first with chance P = (1−r^a)/(1−r^(a+b)). Each minute moves him (2p−100)/100 on average, so the time is ((a+b)P − a) divided by that. Fill the table from large blocks to small; only two rows are needed.

## Writing The Solution

Read the input, call `deliveryTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:newspaper-boy-windy-circular-l-run]]

The time complexity is O(m^2 · log M) and the extra space is O(length + m).

Common mistake: forgetting to add the width of the block to the far distance.

**A walk on a line or circle visits an interval, so track its ends.**
