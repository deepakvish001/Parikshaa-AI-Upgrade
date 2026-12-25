## Problem

**Sort a typed text into blank, a clean whole amount, one that only starts like an amount, or a rejected one.**

```text
Input     Output
4         ok 250
"250"     check 12
"12rs"    blank
" "       reject
"rs 40"
```

`250` converts in full. `12rs` fails as a whole but starts with `12`. Spaces are blank. `rs 40` starts with a letter.

## Understand The Problem

- Blank must be checked before converting, since `Number` turns it into `0`.
- `+text` reads the whole text; `parseInt` stops at the first wrong character.

> **Note:** `"1e3"` and `"0x1e"` are numbers for `Number`, though `parseInt` reads only their first digit.

## Coming Up With The Solution

### Example 1: a price with a tail

Take `"7.5"`. It is not blank. `+"7.5"` is `7.5`, which is not whole, so rule 2 fails. `parseInt` reads `7` and stops at the point, so the result is `check 7`. Now take `"0x10"`: `+` reads it as base sixteen and gets `16`, so the result is `ok 16`.

**Why this example?** the two functions disagree, and the order of the rules decides which one wins.

### Brute force

You could scan the characters yourself, handling signs, points, exponents and the `0x` form. That is a small parser with many cases, and JavaScript already has both readings built in.

### Optimal

Trim first: an empty result means `blank`. Then convert with `+text` and accept it when `Number.isInteger` is true and it is not negative. A text that is not a number gives `NaN`, which is not an integer, so it moves on. Then `parseInt(text, 10)` reads the leading digits; `m >= 0` is false for `NaN` and for negatives, so both are rejected.

## Writing The Solution

Read the input, call `readFee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(1).

Common mistake: skipping the blank test, which accepts an empty box as `ok 0`.

**`Number` judges the whole text, `parseInt` only the start, and empty text becomes `0`.**
