## Problem

**Find the fewest flags that can stay after peeling same-colour groups from both ends.**

```text
Input        Output
caabzdbaac   2
```

The ends are c and c, so both go. Then a a at the left and a a at the right go, and then b from each side. z and d are left with different letters, so the answer is 2.

## Understand The Problem

- Both groups are non-empty and use one common letter.
- The two groups cannot share a flag, so one single flag can never be removed.
- The two groups may have different sizes.

> **Note:** Removing more of a letter only helps, because the new ends can never be worse for later moves.

## Coming Up With The Solution

### Example 1: uneven runs

Take `aaabca`. The ends are both a. Remove all three a on the left and the one a on the right. The row bc is left, and its ends differ. The answer is 2.

**Why this example?** The two sides have runs of different length. Removing one flag per side would stop too early.

### Brute force

Try every left size and right size at every step and remember the rows seen. It is far too slow for 100000 flags.

### Optimal

Keep `i` at the left end and `j` at the right end. While `i < j` and both show the same letter `c`, move `i` forward past all `c`, then move `j` back past all `c`. The number left is `j - i + 1`. If one run covers everything, the pointers cross and the answer is 0. Each pointer only moves one way, so it is linear.

## Writing The Solution

Read the input, call `shortestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-trim-matching-end-flag-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: letting the loop run when `i` equals `j`. That removes a lone flag, which no move allows.

**When both ends agree, take the whole run from both, but never from a single flag.**
