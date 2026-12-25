## Problem

**Count the ordered pairs of workshops whose walk never takes the charcoal below 0.**

```text
Input    Output
4 2      7
1 2 -3
2 3 4
2 4 -1
```

In sample 1 there are 7 good trips. No trip can start at workshop 1, and none from 4 can reach it.

## Understand The Problem

- The order of the pair matters.
- The check is after every lane, not only at the end.
- Zero charcoal is still allowed.

> **Note:** A lane changes the charcoal by the same amount in both directions, but the dips of a path depend on the direction.

## Coming Up With The Solution

### Example 1: a short line walked both ways

Take a line with lanes +5 and then -3, and start with 0. Walking forward gives 5 and then 2, so it is good. Walking backward gives -3 at once, so it is not.

**Why this example?** It shows that the two directions of one path are different questions.

### Brute force

Walk from every workshop. That is about 30000 times 30000 steps on a large tree where nothing blocks the way.

### Optimal

Cut at a centroid and count the paths through it. From the centre record the sum, the lowest and the highest prefix. Walked towards the centre, the lowest point is the sum minus the highest prefix. The first half is fine when h plus that is not negative, and then the second half needs a lowest prefix of at least minus h minus the sum. Sort and binary search, and subtract pairs from one branch.

## Writing The Solution

Read the input, call `goodTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apprentice-charcoal-between-tw-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: Using the same minimum for both directions of a half.

**A path through a centre is one half read backwards and one half read forwards.**
