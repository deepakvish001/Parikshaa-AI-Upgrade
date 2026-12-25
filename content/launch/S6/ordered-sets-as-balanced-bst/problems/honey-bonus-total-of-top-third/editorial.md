## Problem

**After each change, add up the heaviest ceil(m / 3) jars.**

```text
Input       Output
6           10
add 10      40
add 40      40
add 30      70
add 25      30
remove 40   80
add 50
```

After 10, 40, 30 and 25 there are four jars, so two count: 40 + 30 = 70. Removing 40 leaves three jars, so one counts: 30.

## Understand The Problem

- `t` changes slowly: it grows or shrinks by at most one per change.
- A removal can come from either group.
- The total needs 64 bits.

> **Note:** A median solution is not enough: the border is at one third and a sum is wanted.

## Coming Up With The Solution

### Example 1: six jars and one leaves

Jars 9, 7, 5, 4, 3, 2: two count, 9 + 7 = 16. Remove 9. Five jars remain, so still two count: 7 moves to first place and 5 moves up from the others, total 12.

**Why this example?** Removing a bonus jar makes another jar cross the border.

### Brute force

Sort all jars after every change and add the first t. With 60000 changes this is billions of steps.

### Optimal

Keep `top` with the t heaviest and `rest` with all others, and the sum of `top`. A new jar goes to `top` only if it is heavier than the lightest jar there. A removed jar is in `top` if its weight is at least that lightest one. Then fix the size: move the heaviest of `rest` up, or the lightest of `top` down, adjusting the sum. Only a jar or two move, so each change costs O(log n).

## Writing The Solution

Read the input, call `topThird`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-bonus-total-of-top-third-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: keeping the sum in 32 bits, or forgetting to change it when a jar moves between the groups.

**A border in a sorted list can be kept with two sorted groups and a few moves.**
