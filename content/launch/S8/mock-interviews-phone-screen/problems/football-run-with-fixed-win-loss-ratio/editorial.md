## Problem

**Find the longest run of matches whose wins and losses are in the ratio `p : q`.**

```text
Input    Output
6 2 1    4
LWDWLL
```

With ratio 2 : 1, a win is worth 1 and a loss minus 2. The totals are 0, -2, -1, -1, 0, -2, -4. Total 0 returns after match 4, and -2 returns after match 5, giving lengths 4 and 4.

## Understand The Problem

- Only neighbouring matches form a spell.
- Draws change neither count, but they add to the length.
- A spell with wins and no losses is never balanced.

> **Note:** The ratio is checked by multiplying, so no division or fraction is needed.

## Coming Up With The Solution

### Example 1: a ratio of three wins to one loss

Take `p = 3`, `q = 1` and `DWLWW`. A win adds 1 and a loss takes 3. The totals are 0, 0, 1, -2, -1, 0. Total 0 is first at position 0 and again at position 5, so all 5 matches are balanced.

**Why this example?** The draw at the start still counts in the length.

### Brute force

Start at every match and extend, counting wins and losses. For 100000 matches that is about 5 billion steps.

### Optimal

`wins × q - losses × p` must be zero. So give a win the value `q` and a loss `-p`: the spell is balanced when its values sum to zero. A spell sum is the difference of two running totals, so we need two equal totals as far apart as possible. Store only the first position of each total and compare every later one with it. The total can reach 10^10, so it needs 64 bits.

## Writing The Solution

Read the input, call `longestSpell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:football-run-with-fixed-win-lo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the total in an `int`. It wraps round and finds false matches.

**Turn a ratio into weights, and a balance into a zero sum.**
