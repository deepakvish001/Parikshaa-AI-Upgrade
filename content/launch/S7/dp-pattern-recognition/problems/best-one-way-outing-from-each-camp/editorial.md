## Problem

**For every camp find the best score of a one way walk that starts there.**

```text
Input     Output
4         8 10 8 10
1 5 2 8
1 2 3
1 3 1
3 4 2
```

Camp 2 collects the most by walking to camp 4: 5 − 3 + 1 − 1 + 2 − 2 + 8 = 10.

## Understand The Problem

- The walk never returns, so each trail is paid once.
- Staying at the start is a valid outing.
- Every camp on the route gives its supply once.

> **Note:** The best end can lie in any direction, also back towards camp 1.

## Coming Up With The Solution

### Example 1: a rich camp in the middle

A line with supplies 2, 9, 2 and trails of cost 1. From camp 1 walk to camp 2: 2 − 1 + 9 = 10, or on to camp 3: 11. From camp 2 go either way: 9 − 1 + 2 = 10.

**Why this example?** It shows that each camp has its own best direction.

### Brute force

Start a search at every camp. For 40000 camps that is about 1.6 billion visits.

### Optimal

Root the tree at camp 1. From the leaves up, find for each camp the best and second best gain from stepping into a child. Then from the root down, find for each child the gain of stepping up: the parent's supply plus the better of the parent's own upward gain and its best child branch that is not this child, minus the trail cost. Gains below 0 are dropped. The answer is the supply plus the larger of the two directions.

## Writing The Solution

Read the input, call `bestOutings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-one-way-outing-from-each-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: passing the parent's best branch to the child that made it. The walk would turn back on the same trail.

**To answer for every root, combine what comes from below with what comes from above.**
