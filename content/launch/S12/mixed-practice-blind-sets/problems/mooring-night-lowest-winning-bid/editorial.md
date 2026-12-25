## Problem

**For every boat, find the offer at which it starts to get a night in the best plan.**

```text
Input     Output
4         5 5 6 0
1 2 2 4
8 6 5 3
```

Boats 1, 2 and 4 are chosen, and nights 1 and 2 form a full stretch that boats 1, 2 and 3 compete for.

## Understand The Problem

- A night holds one boat, and a boat needs a night not after its deadline.
- The border depends only on the other boats.
- A deadline larger than n acts like n.

> **Note:** Some best plan is found by taking offers from high to low.

## Coming Up With The Solution

### Example 1: a full stretch

Take deadlines 1, 3, 3, 3 with offers 9, 6, 5, 4. The first three are chosen and night 3 is full. The boat with offer 4 must beat the cheapest of them, 5. Any chosen boat is replaced only by that boat, so each has border 4.

**Why this example?** The full night after a deadline, not the deadline itself, decides the competition.

### Brute force

Try all sets of boats and compare the best total with and without each boat. This is exponential.

### Optimal

Choose greedily by offer, with a union-find of free nights. Night t is full when t chosen boats have deadline at most t. A left-out boat with deadline d sits under the first full night T at or after d; to get in it must replace a chosen boat with deadline up to T, so its border is the cheapest of those. A chosen boat with deadline e can be replaced by a left-out boat exactly when that boat's T is at least e, so its border is the largest such offer, or 0 if none.

## Writing The Solution

Read the input, call `lowestBids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mooring-night-lowest-winning-b-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing a left-out boat only with boats up to its own deadline, while a later boat may hold an early night in the set.

**In greedy sets, exchanges are decided by the tight prefixes.**
