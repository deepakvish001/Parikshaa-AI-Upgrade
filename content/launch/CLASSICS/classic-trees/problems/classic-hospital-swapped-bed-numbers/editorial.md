## Problem

**Two numbers in a search tree were exchanged. Put them back.**

```text
Input   Output
4       2 3
2 2 3
1 0 4
4 0 0
3 0 0
```

Reading in order gives 1, 3, 2, 4. There is one drop, from 3 to 2, so those two are exchanged back.

## Understand The Problem

- Only numbers move. The links stay as they are.
- A node can be larger than its parent's limit even when it looks fine next to its parent.
- Two exchanged numbers cause one drop or two drops in the in-order list.

> **Note:** Checking only parent and child is not enough, because the fault can be against a grandparent.

## Coming Up With The Solution

### Example 1: two drops

The correct list is 1, 2, 3, 4, 5, 6. Exchange 2 and 5 to get 1, 5, 3, 4, 2, 6. The first drop is 5 to 3, and its earlier number 5 is wrong. The second drop is 4 to 2, and its later number 2 is wrong. Exchange 5 and 2.

**Why this example?** Far apart numbers give two drops, and each drop holds only one of the guilty numbers.

### Brute force

Try exchanging every pair and test whether the list is increasing. That is about n³ / 2 steps, hopeless for 30000 nodes.

### Optimal

An in-order walk of a search tree gives increasing numbers. Keep the previous node while walking. Whenever the current number is smaller than the previous one, mark a drop. At the first drop, remember the previous node. At every drop, remember the current node. After the walk, exchange the numbers of those two nodes. With one drop this picks its two neighbours, which is right. A stack avoids deep recursion. An interviewer may then ask for O(1) memory, and Morris traversal gives it by borrowing empty right links.

## Writing The Solution

Read the input, call `repairTree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hospital-swapped-bed-n-run]]

The time complexity is O(n) and the extra space is O(h), h is the height of the tree.

Common mistake: stopping at the first drop. Then two numbers that are far apart are repaired wrongly.

**Turn a search tree problem into a sorted list problem.**
