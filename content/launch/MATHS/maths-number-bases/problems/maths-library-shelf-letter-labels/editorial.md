## Problem

**From the book labelled `s`, find the label `d` places away.**

```text
Input    Output
1        CB
3 BC 2
```

With `k = 3`, `B` is worth 2 and `C` is worth 3, so `BC` is `2 × 3 + 3 = 9`. Adding 2 gives 11. Then `11 − 1 = 10` leaves 1, which is `B`, and `10 // 3 = 3`. Next `3 − 1 = 2` is `C`. The label is `CB`.

## Understand The Problem

- `k` is how many letters the library uses.
- `s` is the label you start from, and `d` is how far to move.
- The first book is `A`. Nothing stands before it.

> **Note:** `AA` is not the same book as `A`. So a letter cannot be the digit zero.

## Coming Up With The Solution

### Example 1: crossing from two letters to three

Take `k = 2`. The row is `A, B, AA, AB, BA, BB, AAA`. The label `BB` is `2 × 2 + 2 = 6`. One place later is 7. Now `6` leaves 0, so `A`, and 3 remains. Then `2` leaves 0, so `A`, and 1 remains. Then `0` leaves `A`. The answer is `AAA`.

**Why this example?** The label grows by one letter here, and that is where plain base `k` goes wrong.

### Brute force

Count all labels shorter than `s`, add the place of `s` among labels of its length, add `d`, and search for the new length. It is correct but has more parts that can slip.

### Optimal

Call the position of a book `place`. Reading a label gives `place = place * k + value`, where the value of a letter runs from 1 to `k`. So moving is only `place + d`. To write it, note that every `place` of at least 1 is `k * m + r` with `r` from 1 to `k`, in exactly one way. Then `r − 1` is `(place − 1) % k`, and `m` is `(place − 1) // k`. Repeat with `m` until it is 0.

## Writing The Solution

Read the input, call `moveLabel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-shelf-letter-lab-run]]

The time complexity is O(L) per question, L is at most 50 and the extra space is O(L).

Common mistake: using ordinary base `k` with `A` as zero, which makes `A`, `AA` and `AAA` look equal.

**When there is no zero digit, subtract 1 before each remainder.**
