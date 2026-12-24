## Problem

**Swap the sides of every bead on an odd floor and print the new record.**

```text
Input           Output
7               5 8 0 0 3 0 0
5 3 0 0 8 0 0
```

Only the top bead has two different sides, and it is on floor 1, so 8 is now written before 3.

## Understand The Problem

- The record is bead, left side, right side, and `0` is an empty side.
- Floor numbers start at 1 at the top.
- A swapped side moves with everything under it.

> **Note:** A swap below does not change any bead's floor, so the floors can be read from the old toy.

## Coming Up With The Solution

### Example 1: a swap on floor 3 as well

Take 1 2 4 0 0 0 0. Bead 1 is on floor 1, so its sides swap and `0` is written first. Bead 2 is on floor 2 and keeps 4 on its left. Bead 4 is on floor 3 and swaps two empty sides. The record is 1 0 2 4 0 0 0.

**Why this example?** It shows both kinds of floor in one small toy.

### Brute force

Parse the record with recursion and write it again. The idea is right, but a chain of 100000 beads is too deep for plain recursion.

### Optimal

Read the record with a stack of empty places, so every bead learns its left and right item. Then write the toy again from the top with a stack that also stores the floor. On odd floors the right item is written first, on even floors the left one. A `0` is written as it is.

## Writing The Solution

Read the input, call `turnedRecord`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cradle-toy-turn-alternate-floo-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: swapping on every floor. That is a mirror image, not what grandmother did.

**When a change depends on depth, carry the depth on the stack.**
