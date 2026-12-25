## Problem

**Rebuild the line from two registers and print the closing order.**

```text
Input       Output
5           5 1 3 2 4
4 1 5 2 3
1 5 4 2 3
```

Station 4 comes first in the opening register, so it is the head. In the track register, 1 and 5 are before it and 2 and 3 are after it.

## Understand The Problem

- The opening register is head, left, right.
- The track register is left, head, right.
- The answer must be left, right, head, and all codes are different.

> **Note:** The track register alone cannot tell which station is the head. The opening register tells that.

## Coming Up With The Solution

### Example 1: a head with a left pair

Opening 3 1 2 and track 1 2 3. The head is 3, and 1 and 2 are both on its left. In that part, 1 comes first in opening, so it is the top; 2 is after it in track, so it is on the right of 1. Closing order is 2 1 3.

**Why this example?** The left part is not a single station, so the same splitting rule has to be used twice.

### Brute force

Find the head in the track register, cut both lists, and repeat. Searching and copying cost up to about n steps at each station, so a long line needs billions of steps.

### Optimal

Read the opening register and keep open stations on a stack. A new station is normally the left child of the top. But while the top equals the next unused track entry, its left side is over, so pop it; the new station is then the right child of the last popped one. Finally walk head, right, left and reverse the list.

## Writing The Solution

Read the input, call `closingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-registers-give-closing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reading the opening register backwards. That gives right before left in many trees.

**Preorder gives the heads, and inorder tells which side everything is on.**
