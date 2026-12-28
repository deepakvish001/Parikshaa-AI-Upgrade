## Problem

**From the logs of the children's chances, find the log of the chance that at least one of them finishes.**

```text
Input                                   Output
3                                       -2.876820724518e-01
2                                       -4.999306852819e+03
-0.693147180559945 -0.693147180559945   -1.000000000000e-30
2
-5000 -5000
2
-1e-15 -1e-15
```

Two chances of one half give 3/4, whose log is -0.2877; the tiny and the nearly sure cases need the careful forms.

## Understand The Problem

- The logs of $1 - p_i$ can be added, because no child changes the chance of another.
- A log of `0` makes the sum `-inf`, and the answer becomes 0 by itself.
- A log of `-inf` adds 0 to the sum: that child does not matter.

> **Note:** The same step appears in models that ask "did any of these signals fire?", where each signal has its own tiny chance.

## Coming Up With The Solution

### Example 1: one child, seen twice

Take one child with $l = -50$. Then $p$ is about 2e-22. The log of $1 - p$ is about -2e-22, and that is our sum. From this sum we need the log of 1 minus its exp. The exp is almost 1, so the other form is right: the log of 2e-22, which is -50 again.

**Why this example?** One child must give back its own log, so it is a perfect check, and it needs both forms.

### Brute force

Split by the first child who finishes and add those chances with 400 digits. It is right, but far too slow for 50,000 children.

### Optimal

Write one helper for $\log(1 - e^x)$ that changes form at $-\log 2$. Use it for every child, add, and use it on the sum. If the largest log is below -600, the exps are too small to hold. Then products of two chances do not matter, and $P$ is the sum of the chances: take the largest log out, add the exps and put it back.

## Writing The Solution

Read the input, call `log_any_finishes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using one form for both steps. The first step usually meets small chances, and the second a number near 1.

**Ask which number sits near 1, and choose the form that never stores it.**
