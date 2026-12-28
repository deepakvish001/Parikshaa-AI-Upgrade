## Problem

**Build the tree by the given rules, find the `k` nearest stations of each phone with it, and count the nodes visited.**

```text
Input     Output
1         1 3
7 2 2 1   2 5
1 5
3 2
4 8
6 6
8 3
9 9
7 1
4 3
5 7
```

The first phone needs 3 of 7 nodes, the second 5, because the root's fence passes closer than its best station.

## Understand The Problem

- Every node holds a station, also the inner ones.
- The count depends on the order of the steps, so the rules must be followed exactly.
- A child that does not exist costs nothing.

> **Note:** The tree helps when there are few axes. With 20 axes almost every fence is nearer than the worst kept station, and nearly all nodes are visited.

## Coming Up With The Solution

### Example 1: five stations on a line

Stations at 1, 4, 6, 9, 15 and `k = 1`. The root is 6, its children are 4 and 15. The phone at 10 visits 6 (distance 4), then 15 (5), then 9 (1). Back at the root the fence is 4 away, more than 1, so 1 and 4 are skipped: 3 visits.

**Why this example?** The fence was not farther than the best at first; it was so only after the near side had been searched.

### Brute force

Comparing each phone with every station is 20 million distances, and it still does not say how many nodes the tree visits.

### Optimal

Store left, right and axis by station index. The walk offers the station, enters the near side, then compares the squared gap with the worst kept pair. Any station behind the fence differs from the phone by at least the gap on that one axis, so its distance is at least the gap. Equality must enter, since a station with a smaller index may be there.

## Writing The Solution

Read the input, call `stations_by_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log^2 n) to build, about O(k + log n) nodes a phone when d is small and the extra space is O(n).

Common mistake: Checking both children before entering the first. The kept list is then still poor, and far too much is visited.

**One axis alone gives a lower bound, and a lower bound is enough to say no.**
