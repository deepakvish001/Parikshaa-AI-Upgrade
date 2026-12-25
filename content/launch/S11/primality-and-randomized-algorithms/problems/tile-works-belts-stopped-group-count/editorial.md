## Problem

**For each day, count the connected groups left after removing k given belts.**

```text
Input     Output
5 5 4     1
1 2       2
2 3       2
3 4       3
4 1
4 5
1 1
2 1 3
1 5
3 1 2 5
```

One belt of a ring leaves a path. Two belts of the ring cut it into two arcs. Belt 5 is the only way to machine 5. Removing 1, 2 and 5 leaves machines 1, 3 and 4 joined, and 2 and 5 alone.

## Understand The Problem

- The belts come back every night, so days are independent.
- Self belts never split anything.
- The answer is at most k + 1.

> **Note:** k is small but there are many days, so each day must not walk over the whole graph.

## Coming Up With The Solution

### Example 1: three belts around one machine

A square 1, 2, 3, 4 with a diagonal 1-3. Stop the three belts at machine 1. Their labels XOR to zero, but any two are independent, so the rank is 2 and the groups are 1 + 3 - 2 = 2.

**Why this example?** No single belt or pair cuts anything here; only all three do.

### Brute force

For each day, search the running belts and count the groups. That is q times (n + m), about 7·10^8.

### Optimal

Build any spanning tree. Give every other belt a random 60-bit label. Label each tree belt with the XOR of the labels of the other belts whose loop uses it, computed bottom-up with a XOR at the two ends. Then a set of belts that is exactly the border of a set of machines has XOR zero, and other sets do not, except with tiny chance. The borders inside the stopped belts form a space of dimension groups - 1, and it equals k minus the rank of the stopped labels. So groups = 1 + k - rank, found by Gaussian elimination over XOR.

## Writing The Solution

Read the input, call `countGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tile-works-belts-stopped-group-run]]

The time complexity is O(n + m + sum of k · 60) and the extra space is O(n + m).

Common mistake: checking only for zero labels and equal pairs. Three or more belts can be dependent while every two are not.

**Random labels turn a question about connectivity into a question about linear dependence.**
