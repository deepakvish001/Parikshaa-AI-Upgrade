## Problem

**Count the forks from which no branch grows.**

```text
Input           Output
7               4
4 8 2 6 1 3 5
```

4, 8 and 2 all have branches. The four forks 6, 1, 3 and 5 have none, so there are 4 tips.

## Understand The Problem

- Each number that is not `-1` is one fork.
- A tip is what we call a **leaf** of a tree.
- The tag numbers play no part in the answer.

> **Note:** A fork with a single branch is not a tip, even though one side of it is empty.

## Coming Up With The Solution

### Example 1: a lopsided tree

Take `9 9 9 9`. The first 9 has two branches. Its left fork has one branch to the fourth 9. The right fork has none. So the tips are the fourth fork and the right fork: the answer is 2.

**Why this example?** It has a fork with just one branch, which is exactly where a careless test goes wrong.

### Brute force

Keep every fork in a list and check both sides of each one. This is O(n) and fine, it only needs the tree as arrays.

### Optimal

Ask each fork one question: are both sides empty? If yes, it adds 1. If not, its answer is the sum of the answers of the branches it has. A missing branch adds 0. The walk touches every fork once, so the time grows in step with the number of forks.

## Writing The Solution

Read the input, call `countTips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forest-branch-tip-nests-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `or` where `and` is needed. A fork with one branch then counts as a tip.

**A leaf is a node with no child at all.**
