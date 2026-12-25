## Problem

**Find every start where one common number added to the tune makes all readable notes agree.**

```text
Input            Output
7 3              2
5 7 9 6 8 10 3   1 4
1 3 5
```

The tune 1 3 5 sits on 5 7 9 with `d = 4` and on 6 8 10 with `d = 5`. The other three starts give unequal differences.

## Understand The Problem

- `0` in either array means the note cannot be read, so that place is skipped.
- `d` may change from start to start, and may be negative.
- The answer is a list of starts, counted from 1.

> **Note:** If a start has no place where both notes are readable, the tune fits there.

## Coming Up With The Solution

### Example 1: a smudge inside the song

Take the song 9 0 11 and the tune 2 3 4. The middle place is skipped. The differences are 9 − 2 = 7 and 11 − 4 = 7. So k = 2, their sum is 14 and the sum of squares is 98. Since 2 · 98 = 14², the tune fits.

**Why this example?** It shows that the smudged place must be left out of k as well as out of the sums.

### Brute force

At every start compare the tune note by note. A blank or repeated tune on a repeated song makes this about 2.5 billion steps.

### Optimal

The value `d` is not known, so test only that the differences are equal. For k numbers, k · (sum of squares) is never smaller than the square of the sum, and the two are equal only when all numbers are the same. Make for the song and the tune a 0/1 array of readable places, the notes and their squares. Reverse the tune arrays. Then k, the sum of `song − tune` and the sum of `(song − tune)²` over readable places are products of these arrays, six convolutions in all. Each single product stays below the modulus, so it is exact. The final check needs 64-bit numbers.

## Writing The Solution

Read the input, call `tuneStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-tune-on-another-key-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting k from the tune alone. A smudge in the song then adds to k but not to the sums.

**To ask whether unknown differences are all equal, compare k times the sum of squares with the square of the sum.**
