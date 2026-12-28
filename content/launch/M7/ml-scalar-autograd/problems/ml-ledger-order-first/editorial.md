## Problem

**List everything the root was made from, each entry once and after its parents, following a fixed visiting rule.**

```text
Input     Output
2         6
6 5       0 4 1 2 3 5
leaf      3
leaf      1 0 2
add 1 0
mul 2 1
tanh 0
add 4 3
3 2
leaf
leaf
mul 1 0
```

Line 5 sends us to 4 first, and 4 needs 0. After 0 and 4 comes the right side: 1, 2, 3. Line 0 is not written again. The root is last.

## Understand The Problem

- The root is always the last entry of the list.
- Entries that the root does not use are missing, even if they come later on the tape.
- An entry with many children is written once, at the first visit.

> **Note:** Read from the end, this list is a safe order for sending slopes: when an entry is reached, all its children have already sent theirs.

## Coming Up With The Solution

### Example 1: a small detour

Leaf A, B from A, C from A and B, root C. Visit C: its left parent A has none, so write A. Then B: its parent A is there, so write B. Then write C. The list is A, B, C.

**Why this example?** A is near the root and also far from it. Ordering by distance alone would get this wrong.

### Brute force

Write the visit as a function that calls itself and search the list each time. The search costs up to 50,000 looks an entry, 2.5 billion in all, and a long chain breaks Python's call limit.

### Optimal

Keep a stack of pairs: an entry and whether its parents are done. Take the top one. If they are done, write it. If it was visited before, skip it. Otherwise mark it, put it back as done, and lay its parents on top, right one first. A set answers "visited?" at once. Each entry and each link is handled once.

## Writing The Solution

Read the input, call `ledger_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Going out from the root level by level and turning the list round. A parent on a short and a long path then lands behind its child.

**Arrive once, wait for the parents, then write.**
