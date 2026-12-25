## Problem

**How do you build a list that grows, shrinks and gives back its memory?**

```text
Input   Output
6       0 1 1 1
1 5     0 2 2 1
1 8     0 3 4 1
1 2     8 3 4 1
3 1     2 2 4 1
2       8 1 2 1
2       0
```

Three pushes make capacity 4. Position 1 holds 8. Popping twice leaves one order, a quarter of 4, so the capacity becomes 2.

## Understand The Problem

- `size` counts orders, `cap` counts places.
- The list owns one block, or none when it is empty from the start or freed.

> **Note:** popping the last order can leave a list with no orders but one place.

## Coming Up With The Solution

### Example 1: up and down

Push 6, 7, 8, 9, 10: the capacity goes 1, 2, 4, 8. Pop three times: the sizes are 4, 3, 2. At size 2, which is a quarter of 8, the capacity becomes 4. A push then fits without any resize.

**Why this example?** it shows why shrinking at a quarter does not make the list jump back and forth.

### Brute force

A fixed array of the largest size stores the same values. It wastes room and teaches nothing about giving memory back.

### Optimal

Keep one helper that resizes to a given capacity and saves the new pointer. `list_push` calls it when full. `list_pop` checks for an empty list first, reads the value before the block can change, and shrinks only at a quarter. `list_get` checks the position against `size`, not `cap`. `list_free` returns the block and sets pointer, size and capacity back to the empty state, so the list can be used again.

## Writing The Solution

Read the input, call `list_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: halving at half, reading past `size`, or leaving `cap` set after freeing.

**Grow when full, shrink when a quarter, reset when freed.**
