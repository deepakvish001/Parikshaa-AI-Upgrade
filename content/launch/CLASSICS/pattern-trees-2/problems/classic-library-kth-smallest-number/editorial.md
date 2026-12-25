## Problem

**After adds and removals, report the k-th smallest book number on the shelf.**

```text
Input   Output
7       4
+ 4     7
+ 2     -1
+ 7
? 2
- 4
? 2
? 3
```

After three adds the shelf is 2, 4, 7, so k = 2 gives 4. Removing 4 leaves 2 and 7: k = 2 gives 7, and k = 3 gives -1.

## Understand The Problem

- The register holds each number at most once.
- Questions come between changes, so you cannot sort once at the end.
- A question never changes the shelf.

> **Note:** Adding a book twice or removing a missing book must not change any count.

## Coming Up With The Solution

### Example 1: walking down by counts

Take books 10, 20, 30, 40 and 50, with 30 at the root. Its left subtree holds 2 books. For k = 4 we skip the 2 on the left and the root, so we look for the 1st book on the right, which is 40.

**Why this example?** Each step drops a whole subtree with one comparison.

### Brute force

Keep a list and sort it for each question. With 100000 lines this is billions of steps.

### Optimal

Picture a balanced search tree of all numbers 1 to 100000, where the node of a range is its middle number. Store in each node how many books are in its subtree. To add or remove x, walk from the root to x and change each count by one, but only if the shelf really changes. To find the k-th book, compare k with the left count: go left, stop, or subtract and go right. The height is 17.

## Writing The Solution

Read the input, call `runRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-kth-smallest-n-run]]

The time complexity is O(q log V), V = 100000 and the extra space is O(V).

Common mistake: updating the counts for a repeated add or a missing removal, which breaks every later answer.

**A size in every node turns a search tree into a ranking tree.**
