## Problem

**How do you keep one number for every pair of teams without keeping it twice?**

```text
Input     Output
3 5       3
1 0 2 3   9
1 2 1 4   3 9 7
1 1 1 5
2 2 0
3 1
```

The pair 0 and 2 lives in row 2, place 0, and holds 3. Team 1 reads its row, which gives 5, and then row 2, place 1, which gives 4, a total of 9.

## Understand The Problem

- Row `i` holds partners `0` to `i`, so it is longer than the row above it.
- `slot` must give the same address for `a, b` and for `b, a`.

> **Note:** wiping a row does not touch the fixtures that live in later rows.

## Coming Up With The Solution

### Example 1: a total for a middle team

Take 4 teams and team 2. Its own row holds partners 0, 1 and 2, say `1 5 2`. Its fixture with team 3 is not there; it sits in row 3 at place 2, say 4. The total is 1 + 5 + 2 + 4 = 12, each fixture read once.

**Why this example?** the team has partners both inside its row and below it.

### Brute force

Walk the whole triangle for every total. It has about half a million numbers for 1000 teams, far too many for 20000 totals.

### Optimal

Allocate `n` pointers and give row `i` a zeroed block of `i + 1`. In `slot`, the larger team picks the row and the smaller the place. A total reads places `0` to `a` of row `a`, then place `a` of every row after it, which is `n` reads in all. Free each row and then the pointer array.

## Writing The Solution

Read the input, call `slot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n^2).

Common mistake: starting the column walk at row `a`, which counts the practice points twice.

**For pairs without order, let the larger index be the row.**
