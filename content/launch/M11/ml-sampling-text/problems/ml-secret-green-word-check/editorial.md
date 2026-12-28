## Problem

**Count the different green pairs of a text and of every stretch of `w` pairs, and see where there are too many of them.**

```text
Input         Output
1             4 3 1.299038 0 2.000000
6 3
3 5 1 7 3
4 2 6 2 6 1
```

Four different pairs with three green ones give z 1.299. The first stretch has three green pairs out of three and z 2.

## Understand The Problem

- `z` says how many standard deviations the green count lies above what an honest writer would get.
- With `n` words there are `n - 1` pairs.
- Two stretches of the same length can have different `T`.

> **Note:** A long text with a small surplus can have a higher `z` than a short one with only green pairs.

## Coming Up With The Solution

### Example 1: a short text with a phrase said twice

Take the words 1 2 1 2 3 and the rule `(x + 2y) mod 5 < 2`. The pair 1-2 gives 0 and is green, 2-1 gives 4 and 2-3 gives 3. So `T` is 3, `G` is 1 and z is (1 - 1.2) / 0.849 = -0.236. The stretch of 3 pairs from 0 has 1-2 twice: `T` is 2, `G` is 1 and z is 0.289. The one from 1 has all three different pairs: -0.236.

**Why this example?** Counting 1-2 twice would give 2 green out of 3 and z 0.943, a false alarm.

### Brute force

Build a set for each stretch. With 80,000 words and `w` 40,000 that is 1.6 billion pairs.

### Optimal

Write each pair as one number and sort with a stable sort; equal neighbours give the last earlier place of the same pair. Place `i` is the first of its kind for starts after that place, from `i - w + 1` up to `i`. This is one range, so add 1 at its beginning and take 1 off after its end. A running sum gives `T` for all starts, and the green places alone give `G`.

## Writing The Solution

Read the input, call `green_check`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Removing repeated pairs from the whole text first. A stretch then loses pairs that are new inside it.

**Turn the question around: not which pairs a stretch has, but which stretches a pair counts for.**
