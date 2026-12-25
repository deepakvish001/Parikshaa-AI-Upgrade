## Problem

**For every node of a tree, find the longest block of consecutive integers among the values in its subtree.**

```text
Input       Output
5           4 2 1 1 1
4 2 5 3 3
1 1 2 2
```

The subtree of station 2 has the values 2 and 3, a run of 2. The whole tree has 2, 3, 4 and 5, a run of 4.

## Understand The Problem

- A subtree's set contains the sets of all its children.
- Repeated values count once.
- Runs can join values from different children even without the node's own value.

> **Note:** Insertions never split a run.

## Coming Up With The Solution

### Example 1: Joining two runs

A set holds 10, 11 and 13, so the runs are 10..11 and 13. The length 2 is stored at 10 and at 11. Now 12 arrives. The run ending at 11 has length 2 and the run starting at 13 has length 1, so the new run has length 4, stored at 10 and at 13.

**Why this example?** It shows that only the two ends of a run need the correct length.

### Brute force

Collecting and sorting every subtree costs n squared on a long line, over a billion steps.

### Optimal

Process children before parents. Take over the set of the largest child and insert the node's value and all values of the other children. A value is inserted again only when it lands in a set at least twice as large, so O(n log n) insertions happen. An insert reads x-1 and x+1 and writes the two ends. The answer only grows, starting from the big child's answer.

## Writing The Solution

Read the input, call `longestRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-tree-longest-star-run-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: Inserting a repeated value again, or updating the best only at the node's own value.

**Reuse the biggest child and pay only for the small ones.**
