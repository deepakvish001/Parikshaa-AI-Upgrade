## Problem

**For every stop, find the k-th largest rider count in its branch.**

```text
Input       Output
5 2         9 9 -1 -1 -1
4 9 7 9 1
1 1 2 2
```

The whole tree has 9, 9, 7, 4, 1. The second value is 9, and the two equal 9s count separately.

## Understand The Problem

- A branch includes the stop itself and all stops below it.
- Equal values keep separate places.
- `k` is at most 10, so a short list per stop is enough.

> **Note:** Only the question asks for one position, but the merge needs all k values.

## Coming Up With The Solution

### Example 1: a small fork

Take riders 2, 6, 5 where stops 2 and 3 hang from stop 1, with k = 2. Stop 2 keeps 6, stop 3 keeps 5. Stop 1 merges 2, 6 and 5 into 6 and 5, so its answer is 5 and the others are -1.

**Why this example?** The answer of the parent comes from two different children.

### Brute force

Gather every value of a branch and sort it. A long line of stops makes branches of length n, n-1, n-2 and so on, which is billions of steps.

### Optimal

A value that is not among the k largest of a child branch cannot be among the k largest of the parent branch. So keep k sorted values per stop. Go from stop n to stop 1: read the answer, then merge the list into the parent and cut it to k.

## Writing The Solution

Read the input, call `kthCrowded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bus-routes-kth-crowded-stop-run]]

The time complexity is O(n · k log k) and the extra space is O(n · k).

Common mistake: using a set for the lists, which drops equal rider counts.

**When only the top few matter, pass only the top few upwards.**
