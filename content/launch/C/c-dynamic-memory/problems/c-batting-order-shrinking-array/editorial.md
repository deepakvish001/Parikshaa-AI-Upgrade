## Problem

**Which functions keep a batting order in a block that grows when full and gives room back when mostly empty?**

```text
Input   Output
7       1 2
4 7     3 4
4 9     5
1 1 5   no
4 2     held 1
3 1     held 0
2 0
3 5
```

Two numbers fit in the first block of 2. The third one needs room, so the capacity doubles to 4. A fourth number fits. Removing one leaves 3 of 4, so nothing shrinks, and position 5 does not exist.

## Understand The Problem

- `n` is how many numbers are stored; `cap` is how many fit in the block.
- A refused operation changes neither of them.
- The last two lines show the blocks held before and after `order_free`.

> **Note:** shrinking at a quarter, not at a half, stops the block from growing and shrinking again and again at one border.

## Coming Up With The Solution

### Example 1: the list that empties

Start empty and push 4 and 8: capacity 2, one block. Push 6: full, so capacity 4. Remove twice: after the second removal 1 of 4 stays, which is a quarter, so capacity 2. Remove once more: nothing stays, the block is freed and capacity is 0.

**Why this example?** it passes through growing, shrinking and freeing in six steps.

### Brute force

A new block of exactly `n` numbers on every change is correct for the list, but copies all numbers each time. With 120000 pushes that is billions of copies.

### Optimal

Double when full. Then each copy is paid for by the many cheap pushes before it, so a push costs a constant on average. Use `memmove` to shift, because source and target overlap. Shrink only at a quarter and free at zero.

## Writing The Solution

Read the input, call `order_insert`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) for changes at the end and the extra space is O(n).

Common mistake: keeping the block when the list is empty, or halving as soon as half is free; the printed capacity or the held count goes wrong.

**Every block you ask for must have a moment where you give it back.**
