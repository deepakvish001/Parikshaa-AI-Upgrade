## Problem

**Find line x of the sorted list of orders where no bell is on its own hook.**

```text
Input   Output
4 5     3 4 1 2
```

Three orders start with bell 2. So line 5 is the second of those that start with 3, which is 3 4 1 2.

## Understand The Problem

- Orders are compared hook by hook.
- A bell may not hang on the hook with its own number.
- The list is very long, but x is at most 10^18.

> **Note:** With n = 20 there are about 9 · 10^17 orders, and with n = 21 more than 10^18.

## Coming Up With The Solution

### Example 1: the first hook for 4 bells

Bell 1 cannot take hook 1. With bell 2 there, three bells and 3 hooks remain, of which bells 3 and 4 still have their own hooks: D(3,2) = 3 orders. So lines 1 to 3 start with 2, lines 4 to 6 with 3.

**Why this example?** It shows that a block size depends on how many of the remaining bells are restricted.

### Brute force

List the orders one by one. That is hopeless once x is large.

### Optimal

With m hooks left and f remaining bells whose own hook is still open, the count D(m,f) satisfies D(m,0) = m!. One forbidden pair more removes the orders that use it, which leaves D(m-1,f-1) of them: D(m,f) = D(m,f-1) - D(m-1,f-1). Fill hooks from left to right, trying bells from small to large, and subtract each block that x passes. While more than 20 hooks remain after this one, every block is above 10^18, so the smallest legal bell is taken at once. Check first that x is not past D(n,n) for small n.

## Writing The Solution

Read the input, call `xthOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:xth-order-bells-off-own-hooks-run]]

The time complexity is O(n + 20^3) and the extra space is O(n).

Common mistake: using factorials as block sizes.

**To find the x-th object, count blocks and skip them.**
