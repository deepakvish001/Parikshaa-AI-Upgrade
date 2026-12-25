## Problem

**Add the square of the number of different series over all samples of `k` notes.**

```text
Input   Output
3 2     9
7 7 9
```

The three samples score 1, 4 and 4.

## Understand The Problem

- Notes are different objects even inside one series.
- Only the number of different series in the sample matters.
- The sum is printed modulo `1000000007`.

> **Note:** A square is not the square of the average: the pairs must be counted.

## Coming Up With The Solution

### Example 1: pairs of two series

Take series counts 2 and 1, with `k = 2`, so `n = 3` and there are 3 samples. The first series is in all 3 samples, the second in 2. Both are in 2 samples. The sum is `3 + 2 + 2·2 = 9`: each series once, and the pair in both orders.

**Why this example?** It shows the two kinds of term, a series with itself and two different series.

### Brute force

List all samples. With 100000 notes the number of samples has thousands of digits.

### Optimal

`x · x` is the number of ordered pairs `(u, v)` of series that are both present. A series with `f` notes is present in `C(n,k) − C(n−f,k)` samples. Two series with `f` and `g` notes are both present in `C(n,k) − C(n−f,k) − C(n−g,k) + C(n−f−g,k)` samples. This depends only on `f` and `g`. Different counts add up to at most `n`, so there are fewer than 450 of them. Loop over pairs of counts and multiply by the number of series pairs.

## Writing The Solution

Read the input, call `totalScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:note-series-score-squared-all-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using all `a·a` pairs for equal counts. A series paired with itself is not a pair of two series, so use `a·(a−1)`.

**When contributions depend only on frequencies, loop over frequencies: there are at most about √(2n).**
