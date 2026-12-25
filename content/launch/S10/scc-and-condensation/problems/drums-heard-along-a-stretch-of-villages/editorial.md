## Problem

**Count the strongly connected groups of the drum graph and find the size of the largest.**

```text
Input   Output
6       3 3
2 3
3 3
1 1
5 5
4 6
6 6
```

1 reaches 2 and 3, 2 reaches 3, and 3 reaches 1, so they form one party. Villages 4 and 5 hear each other. Village 6 is alone.

## Understand The Problem

- There is a one-way road from `i` to every village in `l[i]..r[i]`.
- A village may or may not lie in its own stretch; it does not change the parties.
- The roads can be 3.6·10^9, so they must not be stored.

> **Note:** A party need not be a block of neighbouring villages.

## Coming Up With The Solution

### Example 1: a party with a gap

Take 3 villages: village 1 is heard only at 3, village 2 only at 2, village 3 only at 1. Villages 1 and 3 reach each other directly, and village 2 reaches nobody else. The parties are {1,3} and {2}, so the answer is 2 and 2, although 1 and 3 are not neighbours.

**Why this example?** It shows that looking only at neighbouring villages, or assuming blocks, is wrong.

### Brute force

Search from every village along all stretches. With long stretches that is about n^3 steps, or n^2 even with care, far beyond the limit for 60000.

### Optimal

Kosaraju runs one depth-first pass to order the villages by finishing time, then collects groups on the reversed graph in the opposite order. Both passes only ask for one unvisited neighbour. In the first pass, a union-find that skips visited villages gives the first unvisited one at or after `l[u]`. In the second pass we need an unvisited `i` with `l[i] <= x <= r[i]`. Sort villages by `l`; those with `l <= x` form a prefix. A max tree over `r` in that order finds the leftmost `r >= x`, and it counts only if it lies inside the prefix. Taken villages are set to 0.

## Writing The Solution

Read the input, call `drumGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drums-heard-along-a-stretch-of-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: building every road, or keeping only the roads to the two ends of a stretch.

**A search needs neighbours one at a time, so ranges of edges can be answered by a data structure.**
