## Problem

**For two stretches of equal length say whether their mixes are equal, differ by one drop (and which colours), or neither.**

```text
Input         Output
6 4           1 3
1 2 3 3 2 4   0 0
1 3 3         -1 -1
2 4 2         1 4
1 3 2
1 5 2
```

In the first check the sums of codes are 6 and 8, and the sums of squares are 14 and 22. The differences -2 and -8 give `x + y = 4`, so `x = 1`, `y = 3`.

## Understand The Problem

- The order of drops does not matter, only the counts of each colour.
- The pair is ordered: `x` leaves the first stretch and `y` enters it.
- `-1 -1` covers every other case.

> **Note:** Sums of codes can never prove equality on their own, because different mixes can share them.

## Coming Up With The Solution

### Example 1: a fake that fools the two sums

Stretches `{1, 5, 6}` and `{2, 3, 7}` have sum 12 and sum of squares 62, but they share no colour. A check that trusts only those two sums would say `0 0`, while the right answer is `-1 -1`.

**Why this example?** It shows why a third, random check is needed.

### Brute force

Count the colours of both stretches for each check. It is `O(q · len)`, about 1.5 billion steps.

### Optimal

Keep prefix sums of the code, of its square, and of a random 64-bit weight per colour. For a check take the differences `d1`, `d2`, `h`. If only `x` was swapped for `y`, then `d1 = x - y` and `d2 = x² - y²`, so `x + y = d2 / d1`. This gives one candidate, and `h` must equal `w[x] - w[y]`. If `d1` is 0, the only good case is equal mixes, which needs `d2 = 0` and `h = 0`.

## Writing The Solution

Read the input, call `compareWindows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-dye-log-windows-one-swap-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: trusting sums of codes and squares without the random check, or letting the square overflow 32 bits.

**Use exact sums to guess the missing items, and random weights to prove the guess.**
