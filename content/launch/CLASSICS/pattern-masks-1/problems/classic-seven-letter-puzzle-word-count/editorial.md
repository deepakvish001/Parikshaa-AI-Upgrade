## Problem

**For every puzzle, count the listed words that fit it.**

```text
Input     Output
5 2       4 1
net
pet
pen
sea
moon
entspoa
moaners
```

`entspoa` has `e` first. `net`, `pet`, `pen` and `sea` use only allowed letters and hold `e`, so its count is 4. For `moaners` only `moon` holds `m`, so its count is 1.

## Understand The Problem

- Only the set of letters of a word matters, not their order or how often they repeat.
- The first letter of the puzzle must be in the word.
- Copies and words with the same letters are all counted.

> **Note:** A puzzle has only 7 letters, so very few letter sets can ever fit it.

## Coming Up With The Solution

### Example 1: one set, many words

Take words `aa`, `ab`, `ba`, `c` and the puzzle `abdefgh`. The masks are {a} once, {a, b} twice and {c} once. The puzzle needs `a`, so we add {a} and {a, b}: 1 + 2 = 3.

**Why this example?** Two different words share a mask, and one word is made of the first letter only. Both are easy to lose.

### Brute force

Check each puzzle against each word. With 50000 words and 5000 puzzles that is 250 million checks, too slow in Python.

### Optimal

Make a 26-bit mask for each word and count the words of each mask. A word fits when its mask holds the first letter and lies inside the letters of the puzzle. Such masks are the first letter plus a submask of the other six. `sub = (sub - 1) & others` visits all 64 of them. Add the stored count of each one, and stop after the empty submask.

## Writing The Solution

Read the input, call `countWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-seven-letter-puzzle-wo-run]]

The time complexity is O(L + 64 · 7 · p), L is the total length of the words and the extra space is O(w).

Common mistake: looping `while sub`, which skips the empty submask and loses words like `aa`.

**When one side of a question is tiny, list everything it allows and look it up.**
