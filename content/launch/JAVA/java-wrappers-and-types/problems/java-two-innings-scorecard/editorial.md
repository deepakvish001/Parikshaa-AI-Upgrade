## Problem

**How do you compare two `Integer` scores that may be missing?**

```text
Input     Output
4         UP 75
30 45     SAME 400
200 200   ONE 12
- 12      NONE 0
- -
```

Player 1 improved from 30 to 45. Player 2 scored 200 twice, so the word is SAME. Player 3 has one score and player 4 none, and a missing score adds nothing to the total.

## Understand The Problem

- `null` means did not bat, which is different from scoring 0.
- Equal means equal numbers, not the same object.
- Totals treat `null` as 0.

> **Note:** small numbers can make a wrong program look right.

## Coming Up With The Solution

### Example 1: the same score twice

Take `a = 500` and `b = 500`, made by `Integer.valueOf`. Both are not null, so we ask `a.equals(b)`, which is true: SAME, total 1000. With `==` the program would ask whether both names point to one object, which Java does not promise above 127.

**Why this example?** it uses a number outside the range that Java always shares.

### Brute force

Turn each value into text, compare texts for equality and parse them again for the order. It avoids the traps but does extra work and still needs the null checks.

### Optimal

First handle `null`: both, then one. After that both values exist, so `a.equals(b)` compares the numbers, and `b > a` unboxes safely. In `total`, the conditional replaces each `null` by 0 before adding.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `a == b` because it passed for small numbers, or letting `null` reach a place where an `int` is needed.

**Check for null, compare wrappers with equals.**
