## Problem

**List every board of `L` words whose rows and columns read the same.**

```text
Input   Output
4 3     2
ten     bat ate tea
bat     bat ate ten
ate
tea
```

After `bat` on top, the second column starts with `a`, so row 2 is `ate`. The third column then starts with `te`, and `tea` and `ten` both fit.

## Understand The Problem

- The square is symmetric: the letter in row `i`, column `j` equals the letter in row `j`, column `i`.
- A word may repeat in different rows.
- With `L = 1`, every word is a square by itself.

> **Note:** Do not choose all rows first. Each placed row tells how the later rows begin.

## Coming Up With The Solution

### Example 1: a two letter square

Take `ab`, `ba`, `bb`. Put `ab` on top. Row 2 must begin with `b`, so try `ba` and then `bb`. Both give a square. With `ba` on top, row 2 begins with `a`, so only `ab` fits.

**Why this example?** It shows the forced beginning, and two different squares with the same first row.

### Brute force

Try every word in every row and check the columns at the end. With 1000 words and 6 rows that is about a billion billion boards.

### Optimal

After `k` rows, the first `k` letters of row `k + 1` are already written in column `k + 1`. Only words with that beginning can come next. In a sorted list they are next to each other, so binary search finds the first, and walking forward tries them in dictionary order. A dead end is left at once. Since rows are tried in order, the squares come out sorted.

## Writing The Solution

Read the input, call `wordSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-signboard-letter-squar-run]]

The time complexity is O(n log n + nodes · (L + log n)) and the extra space is O(n).

Common mistake: Forcing only one letter of the next row, or forgetting that a word can be used again.

**When choices are linked, let the earlier ones fix the beginning of the next.**
