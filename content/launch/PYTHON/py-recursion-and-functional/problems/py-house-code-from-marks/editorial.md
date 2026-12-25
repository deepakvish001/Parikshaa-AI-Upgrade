## Problem

**How do you change marks, keep some of them and fold them into one code with three small functions?**

```text
Input      Output
3 5 40     55 75
50 20 70   240
```

The bonus of 5 turns 50, 20, 70 into 55, 25, 75. The cut is 40, so 25 is dropped. The code starts at 0, becomes 55 and then 55 * 3 + 75 = 240.

## Understand The Problem

- The order of the steps matters: the cut is tested on the marks after the bonus.
- The same marks in a different order give a different code.

> **Note:** `map` and `filter` return lazy objects that can be walked only once.

## Coming Up With The Solution

### Example 1: a student saved by the bonus

Take bonus 10, cut 40 and marks 35, 30, 95. After the bonus we have 45, 40 and 100, because 105 is cut down to 100. All three reach the cut, although two of them were below 40 before. The code goes 45, then 45 * 3 + 40 = 175, then 175 * 3 + 100 = 625.

**Why this example?** it shows the cap, the cut on new marks and the running code together.

### Brute force

One loop with an `if` and a running variable does everything. It is fine for speed, `O(n)`, but the three jobs are mixed and cannot be reused one at a time.

### Optimal

`map(lambda m: min(100, m + bonus), marks)` changes each mark. `filter(lambda m: m >= cut, marks)` keeps the passing ones. `reduce` from `functools` carries the score from one mark to the next, starting from `0`. Each mark is touched once in every step, so the work is `O(n)`.

## Writing The Solution

Read the input, call `house_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: leaving out the start value of `reduce`; it works on every non-empty list and then crashes on the day nobody passes.

**Give `reduce` the answer for an empty input as its third argument.**
