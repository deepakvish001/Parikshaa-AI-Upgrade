## Problem

**For each chamber, find the most coal in D days when it must be cleared, and when it may not be cleared.**

```text
Input       Output
5 6         16 0
2 1 3 7 3   16 12
3 4 9 5 2   16 9
1 1 2 2     -1 16
            9 16
```

The best plan is 1, 2, 3 with 16 tonnes in 6 days. Chamber 4 takes 7 days, so its first number is -1.

## Understand The Problem

- A cleared chamber always has its whole way to chamber 1 cleared.
- Closing a chamber also closes everything behind it.

> **Note:** Preorder means: a chamber, then all that lies behind it, then the next side part.

## Coming Up With The Solution

### Example 1: jumps

Let the preorder be 1, 2, 4, 3, with 4 behind 2. Leaving 2 jumps over 4 to 3. So a plan without 4 either jumps at 4 or already jumps at 2.

**Why this example?** It shows why "without 4" must look at every chamber on the way to 4.

### Brute force

Merging the tables of two side parts takes D² steps, and doing it again for each chamber multiplies that by 4000.

### Optimal

In preorder, clearing leads from place x to x + 1, and leaving leads to x + size. A place is reached only when all chambers on its way are cleared, so the rule holds by itself. `head[x]` is the best from the start to x, `tail[x]` from x to the end. With i: join head at i, the clear step, and tail at i + 1, over all splits of the days. Without i: join head and tail at a jump of i or of any chamber on its way, and pass this maximum down the tree.

## Writing The Solution

Read the input, call `withAndWithout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clear-or-close-each-chamber-run]]

The time complexity is O(n · D) and the extra space is O(n · D).

Common mistake: counting only the jump of i itself.

**Turn the choices on a tree into steps on a line, and "with" and "without" become steps you can force.**
