## Problem

**Choose `k` notes that fit the question and do not repeat each other.**

```text
Input       Output
1           0 2 1
5 2 3 0.5   0.400000 0.300000 -0.100000
1 0
4 3
8 6
3 -4
0 5
-1 0
```

Note 1 is note 0 with doubled numbers. Once note 0 is taken, its echo is 1 and note 2, with a weaker fit but nothing repeated, goes first.

## Understand The Problem

- Likeness is a cosine, so the size of a vector does not matter.
- The echo looks at the closest taken note, not at the average.
- An echo is never negative, and a zero vector is like nothing.

> **Note:** With `lam` 1 this is a plain search. With `lam` 0 the question is ignored and only difference counts.

## Coming Up With The Solution

### Example 1: three handouts

Say the fits are 0.9, 0.88 and 0.5, notes 0 and 1 have likeness 0.95, note 2 has likeness 0.1 to both, and `lam` is 0.5. Note 0 goes first with 0.45. Now note 1 has 0.44 − 0.475 = −0.035 and note 2 has 0.25 − 0.05 = 0.2. Note 2 is taken.

**Why this example?** The second best fit loses to a weaker note, which is the whole aim.

### Brute force

For every pick compare each free note with every taken one. With 3,000 notes and 300 picks that is about 130 million cosines.

### Optimal

Taking one more note adds only one new likeness to each echo. So keep an array of echoes, start it at 0, and after each pick take the larger of the old echo and the new likeness. With unit vectors, all new likenesses come from one matrix-vector product.

## Writing The Solution

Read the input, call `pick_notes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n d) and the extra space is O(n d).

Common mistake: Starting the echo from the first likeness instead of 0. Then a note that points away from the first pick is paid for being different.

**Keep the largest echo so far; each pick only has to update it.**
