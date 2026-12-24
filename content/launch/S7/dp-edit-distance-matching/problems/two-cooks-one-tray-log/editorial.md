## Problem

**Find the fewest letters of the log that do not agree with some mix of the two orders.**

```text
Input     Output
idli      1
tea
itdeaxi
```

Take `i`, `t`, `d`, `e`, `a` from the two cooks exactly. The last two places hold `l` and `i` against `x` and `i`, so 1 letter is wrong.

## Understand The Problem

- Each dish of both cooks appears once.
- Each cook's order is kept.
- A wrong letter costs 1.

> **Note:** After `i` dishes of one cook and `j` of the other, the next log place is always `i + j`.

## Coming Up With The Solution

### Example 1: a choice that looks good too early

Take `a` as `pq`, `b` as `pr` and log `prpq`. Taking `p` from cook one seems fine, but then `r` must be `q`. Taking `p` and `r` from cook two first, then `pq`, gives 0 wrong letters.

**Why this example?** Both cooks start with `p`, so a quick choice can be wrong.

### Brute force

For every place of the log try both cooks. That is 2 to the power of the log length, up to 2^2000.

### Optimal

The state is how many dishes each cook has given. The last dish came from `a` or from `b`; add 1 if it differs from the log letter, and take the smaller. The first row and column use one cook only. Keep one row.

## Writing The Solution

Read the input, call `fewestWrong`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cooks-one-tray-log-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: deciding greedily whenever both next dishes fit.

**Two sequences feeding one line make a grid, and the line's position is the sum of the two indices.**
