## Problem

**Score each typed line against the true one by the pieces of 1 to `top` letters they share.**

```text
Input         Output
1             1.000000 0.800642
2 2 2
dhire chal
dhirechal
dheere chal
```

The first try differs only in a space, so it scores 1. The second has mean P 0.733333 and mean R 0.819444, and beta 2 pulls the result towards R: 0.800642.

## Understand The Problem

- Spaces go first, so pieces can cross the border of two words.
- An order that is too long for one of the lines is left out, not counted as 0.
- P and R are averaged first; F is worked out once.

> **Note:** Word scores give 0 to a line with one small slip in every word. Pieces of letters still see that the line is nearly right, which suits languages with many word endings.

## Coming Up With The Solution

### Example 1: a cart song

True `gaadi`, typed `gadi`, top 2, beta 1. Order 1: 4 common letters, P = 4/4, R = 4/5. Order 2: `ga`, `ad`, `di` are common, P = 3/3, R = 3/4. The means are 1 and 0.775, so F = 1.55 / 1.775 = 0.873239.

**Why this example?** A missing letter costs only recall, because all that was typed is right.

### Brute force

Write out all pieces and cross out equal ones one by one. With 20,000 letters and 8 orders that is billions of comparisons.

### Optimal

A dictionary per order counts the pieces of a line in one pass. The true line is counted only once, for all tries. For a try, add the smaller of the two counts over its own pieces. The number of kept orders is the smallest of `top` and the two lengths, so no special cases are left inside the loop.

## Writing The Solution

Read the input, call `spelling_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(top · total letters) and the extra space is O(top · L).

Common mistake: Always dividing by `top`. Then a short word typed without any slip gets less than 1.

**Letters see what words miss, as long as only possible orders are counted.**
