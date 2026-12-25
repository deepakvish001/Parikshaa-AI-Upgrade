## Problem

**For each question, find the highest urgency among the files that are in the tray and fit, and count them.**

```text
Input      Output
5          9 1
1 5 10 7   7 1
1 3 20 9
3 6 8
2 2
3 6 8
```

At the first question both files are in the tray and both fit, so the answer is 9 with count 1. Then file 2 leaves, and the same question gives 7 with count 1.

## Understand The Problem

- A file fits when its claim is at most `A` and its days are at least `B`.
- Entry `2 k` counts only entries of kind 1.
- The answer has two numbers, and it is `0 0` when nothing fits.

> **Note:** A maximum cannot forget. Once a file is taken out, the old maximum tells you nothing about the next best file.

## Coming Up With The Solution

### Example 1: one file between two questions

A file enters before question 0 and leaves after question 4. It is alive at questions 0 to 4. With 8 questions this range is just two tree nodes: the node for 0 to 3 and the leaf 4.

**Why this example?** One file is stored twice instead of being inserted and deleted, and every question under those nodes still sees it.

### Brute force

Check every file for every question. With 40000 entries this is about 400 million checks in the worst case, too slow.

### Optimal

Read all entries. Give each file the range of question numbers it lives through, and add it to the O(log q) segment tree nodes that cover the range. At each node, sort files and questions by claim. Sweep the questions, inserting files with a small enough claim into a Fenwick tree over days (counted from the top) that keeps the highest urgency and its count. A question joins the results of all nodes above its leaf: a higher value replaces, an equal value adds its count.

## Writing The Solution

Read the input, call `urgentFiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-urgent-tray-best-file-run]]

The time complexity is O(q log² q) and the extra space is O(q log q).

Common mistake: taking the larger of two counts when two nodes have the same highest urgency. The counts must be added.

**If removing is hard, give every item a lifetime and only ever insert.**
