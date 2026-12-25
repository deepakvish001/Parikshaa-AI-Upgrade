## Problem

**Count the letter strings that a smudged number note can stand for.**

```text
Input   Output
1*20    18
```

The pair `20` is fixed as one letter. The part `1*` gives 18 readings, so the whole note also has 18.

## Understand The Problem

- A code is 1 or 2 characters long and never begins with `0`.
- A `*` stands for one digit from 1 to 9.
- Each different choice of digits and cuts counts, and the total is taken modulo `1000000007`.

> **Note:** A `0` can only be read as the second digit of `10` or `20`.

## Coming Up With The Solution

### Example 1: a star in front of a six

Take `2*6`. After `2` there is 1 reading. After `*` there are 9 singles times 1, plus 6 pair codes times 1, so 15. The `6` alone gives 1 × 15. The pair `*6` can be `16` or `26`, giving 2 × 1. The total is 17.

**Why this example?** A star before a six has two choices, while before a seven it has only one, so the pair counts need care.

### Brute force

Cut the note into pieces of one or two characters in every way and multiply the choices. A note of length n has about 1.6^n cuts, too many for 100000.

### Optimal

The last code is one character or two. So `count[i] = singles(i) × count[i-1] + doubles(i-1, i) × count[i-2]`. Work out `singles` and `doubles` by a few simple cases, keep only two counts, and reduce modulo the prime after every step.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-count-star-code-readin-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: taking 16 codes for `**`. The second star cannot be `0`, so only 15 remain.

**When the last piece is short, a few rolling counts are enough.**
