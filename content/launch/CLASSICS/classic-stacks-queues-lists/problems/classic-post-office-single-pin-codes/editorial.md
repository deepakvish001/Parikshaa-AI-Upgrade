## Problem

**Keep only the codes that appear exactly once in a sorted linked list.**

```text
Input           Output
7               1 5 9
1 2 2 5 7 7 9
```

Codes 2 and 7 appear twice, so every bag with them is removed and 1, 5, 9 remain.

## Understand The Problem

- Equal codes are always neighbours.
- All copies go, not just the extra ones.
- The head itself may have to go.

> **Note:** A helper node before the head means the first bag needs no special case.

## Coming Up With The Solution

### Example 1: two blocks side by side

Take 4, 4, 6, 6, 8. At the dummy the next block is the two 4s, so link to 6. The next block is the two 6s, so link to 8. Code 8 is single and stays.

**Why this example?** Blocks that touch catch the habit of moving forward right after a removal.

### Brute force

For each node count its code by walking the whole list. With 100000 nodes that is 10^10 steps.

### Optimal

Put a dummy node before the head and keep `prev` on the last node that is surely kept. If `prev.next` and the node after it have the same code, walk past every node with that code and set `prev.next` there, without moving `prev`. Otherwise move `prev` forward.

## Writing The Solution

Read the input, call `keepSingles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-single-pin-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Keeping one copy of a repeated code, or moving `prev` right after removing a block.

**Move `prev` only when you are sure the node stays.**
