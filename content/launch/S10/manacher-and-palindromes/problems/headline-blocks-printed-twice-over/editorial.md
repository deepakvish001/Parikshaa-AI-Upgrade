## Problem

**Count the blocks made of one palindrome written twice.**

```text
Input    Output
abaaba   2
```

In `abaaba` the gap in the middle has even palindromes `aa`, `baab` and `abaaba`. Their halves are `a`, `ba` and `aba`, so two of them count.

## Understand The Problem

- `P` may have odd or even length.
- The same letters at another place count again.
- The answer can pass 2^31.

> **Note:** If `P` is a palindrome, `PP` reversed is `PP`, so `PP` is an even palindrome.

## Coming Up With The Solution

### Example 1: a run of one letter

In `aaaaaa` the halves of length 1, 2 and 3 fit at 5, 3 and 1 places, so the count is 9.

**Why this example?** It shows that the count grows like the square of the length.

### Brute force

Try every start and every half length and compare, about n^3 letter checks.

### Optimal

Put separators in, find the radius of every centre. At a gap with even radius `R` letters, a half of length `L ≤ R` works when the block of length `L` ending at the gap is a palindrome. In the separator string its centre is `gap - L`, and it is a palindrome exactly when that centre's radius reaches the gap. So count centres in `[gap-R, gap-1]` with `centre + radius ≥ gap`. Gaps only move right, so start with every centre in a Fenwick tree and delete a centre once the gap passes its reach. Each gap is one range sum.

## Writing The Solution

Read the input, call `doubledPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:headline-blocks-printed-twice-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting all even palindromes, without testing the half.

**A condition on two centres becomes a range count with a sweep.**
