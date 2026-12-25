## Problem

**Count the cadets that can be the one set by hand so that the commands can finish the job.**

```text
Input     Output
4 10      2 1
3 3 3 3
4 1 9 3
```

The wanted changes are 1, 8, 6, 0 modulo 10. Their total is 5 and the weighted total is 5. Cadet `i` works when `5·i` ends like 5, so for the odd `i`.

## Understand The Problem

- A command can be repeated, and `m` repeats do nothing.
- The hand change and the commands can be done in any order.
- The answer is a count and the smallest position.

> **Note:** Look for things that a command leaves alone. Then check that they are enough, not only necessary.

## Coming Up With The Solution

### Example 1: one wrong cadet

Take 4 cadets, m = 7, all at 0, and b = 0 0 3 0. The total is 3 and the weighted total is 9, which is 2 modulo 7. Position i needs 3i = 2 modulo 7, and only i = 3 does it. So exactly cadet 3 works.

**Why this example?** Only one cadet differs, so the answer must be that cadet, and the two totals point to him.

### Brute force

Try every cadet and every mark, and fix the row from the left. That is n² · m steps, hopeless for 50000 cadets and m near a billion.

### Optimal

A command adds 1 − 2 + 1 = 0 to the total, and (j−1) − 2j + (j+1) = 0 to the weighted total. Fixing the row from the left shows that when both totals of b − a are 0 modulo m, the last two cadets come right as well. A hand change of d at position i adds d and i·d, so d equals the total S, and i·S must equal the weighted total W modulo m. Check every i.

## Writing The Solution

Read the input, call `countCadets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parade-drill-with-one-hand-fix-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: dividing W by S. Modulo a general m there is often no inverse, and several positions can work.

**Before simulating a move, ask what it cannot change.**
