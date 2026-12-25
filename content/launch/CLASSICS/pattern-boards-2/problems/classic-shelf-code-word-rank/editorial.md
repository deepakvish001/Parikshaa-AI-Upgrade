## Problem

**Find the position of a word among all different arrangements of its letters, modulo a prime.**

```text
Input   Output
dcab    23
```

With `dcab`, any code starting with `a`, `b` or `c` comes first: 3 · 6 = 18. Then `da` and `db` give 4 more. So the position is 23.

## Understand The Problem

- Equal letters do not make new codes: swapping two of them changes nothing.
- The position starts at 1, so it is the number of codes before the word, plus 1.
- Only the answer is reduced by the prime; the list itself can be far longer.

> **Note:** Arrangements of 100000 letters cannot be listed, so they must be counted.

## Coming Up With The Solution

### Example 1: a short word with one repeated letter

Take `baca`. Its letters have 12 arrangements. At place 1, two letters are smaller than `b`, so add 12 · 2 / 4 = 6. Then `a`, `c`, `a` remain with 3 arrangements. Place 2 has `a`, so add 0, and 2 arrangements remain. Place 3 has `c` with one smaller letter, so add 2 · 1 / 2 = 1. The position is 1 + 6 + 1 = 8.

**Why this example?** It shows that each place adds only the codes with a smaller letter there.

### Brute force

Build all arrangements, drop duplicates, sort and search. Even 12 different letters give 479001600 codes.

### Optimal

Let `W` be the number of different arrangements of the letters left, and `L` their count. The share that starts with a letter appearing `c` times is `W · c / L`. So at each place add `W · smaller / L`, where `smaller` counts the copies of smaller letters. Then set `W = W · c / L` for the letter really used. The prime is larger than any `L`, so dividing by `L` means multiplying by its inverse, and all inverses up to `n` come from one loop. Each place costs 26 steps.

## Writing The Solution

Read the input, call `wordRank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shelf-code-word-rank-run]]

The time complexity is O(26 · n) and the extra space is O(n).

Common mistake: Using `(L - 1)!` for every smaller letter. It counts equal letters as different.

**A rank is the count of everything that branches off earlier with a smaller choice.**
