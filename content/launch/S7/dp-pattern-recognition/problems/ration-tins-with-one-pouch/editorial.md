## Problem

**Fill the bag with tins, paying one pouch for every kind you use.**

```text
Input     Output
2 6       6
2 3 2 1
2 4 1 2
```

Two tins of the first kind and their pouch weigh 5 and give 6, which nothing else beats.

## Understand The Problem

- A kind can be skipped, and then its pouch weighs nothing.
- The pouch is paid once, not per tin.
- The stock limits the number of tins.

> **Note:** The pouch only shifts where the result is written; the window over earlier weights is as usual.

## Coming Up With The Solution

### Example 1: a pouch that changes the choice

A bag of 10 and tins of weight 3, value 5, pouch 4: one tin weighs 7, two weigh 10, so the value is 10. With a pouch of 5, only one tin fits.

**Why this example?** It shows that the pouch takes room once, however many tins follow.

### Brute force

Try every count for every kind. The number of plans explodes with 100 kinds.

### Optimal

For one kind, new[x] is old[x], or the best of old[x − q − k·w] + k·p for k from 1 to c. Put y = x − q. The cells y − k·w share a remainder of w. Number them j = 0, 1, 2 along that remainder. Then the value is the largest old − j'·p among the last c numbers j', plus j·p. A queue with decreasing keys gives that maximum in constant time. Write it to y + q.

## Writing The Solution

Read the input, call `bestFood`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ration-tins-with-one-pouch-run]]

The time complexity is O(n · W) and the extra space is O(W).

Common mistake: treating the pouch as part of every tin, or letting two queue passes pay it twice.

**A one-time cost of a kind only moves the answer; the sliding window stays the same.**
