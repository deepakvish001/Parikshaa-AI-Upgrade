## Problem

**For every list of rooms, count the other rooms whose locking would separate two of them.**

```text
Input     Output
8 8 4     3
1 2       5
2 3       1
3 4       0
4 2
4 5
5 6
3 7
7 8
2 1 6
3 1 6 8
2 3 5
1 4
```

Between rooms 1 and 6 every route goes through 2, 4 and 5, and no other room is forced, so the first answer is 3.

## Understand The Problem

- Listed rooms are never counted.
- A room is critical if it separates any one pair of the list.
- With one listed room the answer is 0.

> **Note:** Adding up pairs would count a room many times.

## Coming Up With The Solution

### Example 1: three tails from one loop

Take a loop 1-2-3 with tails 4 at 1, 5 at 2 and 6 at 3, and list rooms 4, 5 and 6. Locking 1 cuts 4 off, locking 2 cuts 5, locking 3 cuts 6. So the answer is 3, although no two listed rooms have all three on their way.

**Why this example?** The critical rooms of many listed rooms are a union, not a sum.

### Brute force

Lock every unlisted room and search from a listed one, for every evening. That is q times n searches, far too slow.

### Optimal

In the block-cut tree a cut room separates two listed rooms exactly when it lies on their tree path. So we need the cut rooms of the smallest subtree holding all listed rooms. Give cut rooms weight 1. Sort the listed rooms in DFS order of the tree and add the path weights between neighbours, last back to first. Each edge of the subtree is walked twice. Halve it, add the weight of the highest node, and subtract the listed cut rooms. Each path needs one lowest common ancestor.

## Writing The Solution

Read the input, call `splitRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rooms-that-split-the-rehearsal-run]]

The time complexity is O(n + m + K log n), K is the sum of k and the extra space is O(n + m).

Common mistake: forgetting the highest node, whose own edge to its parent is not in the subtree.

**Many terminals in a tree: go round them in DFS order and halve.**
