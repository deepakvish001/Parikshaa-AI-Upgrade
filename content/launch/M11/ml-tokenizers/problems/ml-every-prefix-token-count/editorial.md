## Problem

**Give the number of tokens of every beginning of a text without encoding each one.**

```text
Input         Output
1             1 1 2 2 3 3
6 3 4
0 1 2 3 0 1
1 2
0 1
4 3
```

The third symbol opens the token 5 again, because the pair `1 2` has a lower rank; the count goes from 1 to 2, and stays there when 4 grows into 6.

## Understand The Problem

- A finished token is only finished if nothing more is typed.
- The rank decides, not the length and not the number of tokens.
- The promise makes each spelling belong to one token.

> **Note:** Why neighbours are enough: think of the first join that would cross a border between two tokens. Before it, each token was built inside its own spelling, so the same join would also happen with only these two spellings written together.

## Coming Up With The Solution

### Example 1: two rules on a short text

Ranks: `b c` 0, `a b` 1. Text `a b c`. Place 1: `a`, count 1. Place 2: `ab` starts the text, count 1. Place 3: `bc` ends here and follows the beginning `a`; together they encode to `a`, `bc`, so the count is 1 + 1 = 2. The candidate `c` after `ab` fails: `abc` does not encode to `ab`, `c`.

**Why this example?** Both candidates fit the letters, and only the pair check tells them apart.

### Brute force

Encoding 30,000 beginnings of up to 30,000 symbols is at least 450 million symbol visits, times the rules used.

### Optimal

Take the last token away and the rest is still encoded correctly, because all its neighbours still agree. So go from left to right and store the last token and the count of each beginning. At place `i` try every token whose spelling ends there, at most 16. Accept the one that can stand next to the last token stored at its start; exactly one can. Pairs repeat, so remember each check.

## Writing The Solution

Read the input, call `meter_readings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L + P * L^2), L the longest spelling, P the different token pairs met and the extra space is O(n + m + P).

Common mistake: Asking only whether the table has a rule for the two tokens. For `ab` and `c` it has none, yet `b` and `c` join across the border.

**The newest token depends on one neighbour, not on the whole text.**
