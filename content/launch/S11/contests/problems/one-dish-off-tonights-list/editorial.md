## Problem

**Remove one listed dish so that the powered cable is as short as possible.**

```text
Input       Output
6 3         15 4
1 2 2 1 5
4 3 9 2 6
3 4 6
```

All cables are powered. Dish 4 alone uses the cable of length 9, which is the largest private length, so 24 - 9 = 15 remains.

## Understand The Problem

- A cable is powered when some listed dish lies beyond it.
- Removing dish `d` frees exactly the cables for which `d` is the only listed dish beyond.
- The answer is the powered total minus the largest freed length.

> **Note:** The powered set is the union of the paths, so a cable shared by two paths is counted once.

## Coming Up With The Solution

### Example 1: a fork with a tail

Take cables 2-1 of length 4, 3-2 of length 2 and 4-2 of length 7, with dishes 3 and 4 listed. The counts below dishes 3, 4 and 2 are 1, 1 and 2. Dish 3 owns length 2 and dish 4 owns length 7. The total is 13, so removing dish 4 leaves 6.

**Why this example?** The shared cable of length 4 stays powered whichever dish leaves, and the walk shows it.

### Brute force

Remove each listed dish and mark the paths of all the others again. With 40000 dishes and many listed ones this is about a billion steps.

### Optimal

Every parent has a smaller number, so a loop from `n` down to 2 finishes a subtree before its parent. Keep the number of listed dishes below and the sum of their numbers. A cable with count above 0 is powered. If the count is exactly 1, the sum is the number of that single dish, so add the length to its saved amount. Finally choose the listed dish with the largest saved amount, smallest number first.

## Writing The Solution

Read the input, call `bestDrop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-dish-off-tonights-list-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: freeing only the last cable of a dish. The whole private chain above it goes off too.

**Ask who depends on an edge; if only one node does, give the edge to that node.**
