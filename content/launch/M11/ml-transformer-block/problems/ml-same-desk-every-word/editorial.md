## Problem

**Send every word of a batch through the same widen, bend, narrow layer and count the middle places that no word wakes.**

```text
Input     Output
1         2.500000 5.000000
1 2 2 3   3.500000 1.000000
1 2       1
2 -1
1 0 -1
0 1 -1
1 0 0
1 0
0 2
5 5
0.5 1
```

The middle lists are 2, 2, 0 and 3, 0, 0. Narrowed and shifted they give 2.5, 5 and 3.5, 1. Only the third place is 0 in both.

## Understand The Problem

- `x` holds rows, so the matrix stands on the right: `(B, T, d)` meets `(d, h)`.
- The bias is added before the bend, and the second result is not bent.
- A place is asleep only if no word of any text wakes it.

> **Note:** Words do not see each other here. Mixing between words is the work of attention; this layer thinks about each word alone.

## Coming Up With The Solution

### Example 1: one word, one number

Take x = 2, two middle places with weights 1 and -1, bias 0 and 1. Widened: 2 and -1. Bent: 2 and 0. With narrowing weights 3 and 5 and bias -7 the output is 2 · 3 + 0 · 5 - 7 = -1.

**Why this example?** The output is negative, which shows that only the middle is bent.

### Brute force

Four loops over texts, words, middle places and input numbers. It is correct, but Python does each of millions of products one by one.

### Optimal

Matrix products work on the last two axes, so the whole batch goes through at once: one product, one bias, one element-wise maximum, one more product and bias. For the count, ask whether the middle array is 0 along the text and word axes together, and add up the places that say yes.

## Writing The Solution

Read the input, call `desk_work`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B T d h) and the extra space is O(B T h).

Common mistake: Checking the zeros text by text and adding the counts. One place then counts several times, or counts although another text wakes it.

**Same weights for every word: widen, bend, narrow.**
