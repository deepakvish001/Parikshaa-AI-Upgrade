## Problem

**Build the smallest order whose running maxima add up to `s`.**

```text
Input   Output
7 43    1 7 2 3 4 5 6
```

The board for 1 7 2 3 4 5 6 shows 1, 7, 7, 7, 7, 7, 7, and these add up to 43, which is the total asked for.

## Understand The Problem

- The board never shows less than `i` after `i` passengers, so the smallest total is `n(n+1)/2`.
- The largest total is `n·n`, with token `n` first.
- Every total between them can be made.

> **Note:** The smallest order keeps `1, 2, 3, ...` for as long as possible.

## Coming Up With The Solution

### Example 1: a tail of three

Take `n = 4` and `s = 13`. The smallest total is 10, so 3 extra is needed. A tail of 2 holds only 1 extra, a tail of 3 holds 3. The tail starts at place 2. It holds the full 3 extra only as 4 first, giving 1 4 2 3 with board 1, 4, 4, 4.

**Why this example?** A smaller token at place 2, like 3, could reach only 2 extra, so 1 3 2 4 and 1 3 4 2 fail.

### Brute force

Try the orders from the smallest upwards. There are `n!` of them, so only tiny `n` work.

### Optimal

Let `extra = s - n(n+1)/2`. A tail of `size` tokens can add at most `size(size-1)/2`, when its largest comes first. Take the shortest tail that reaches `extra`, so the front stays `1, 2, ...`. Its first token `x` sits `d` above the place value and adds `d`; after it, `n` can add `(size-1)(size-2)/2` more. So the smallest `d` is `extra - (size-1)(size-2)/2`. Then `n` is forced, and the unused tokens follow in rising order.

## Writing The Solution

Read the input, call `buildQueue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-board-total-check-in-que-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: computing `n(n+1)/2` in a 32-bit integer, or moving only token `n`.

**For a smallest construction, keep the front untouched and solve in the shortest possible tail.**
