## Problem

**Give each kind of question a line so that the promise holds for all together at the lowest cost.**

```text
Input                                 Output
1                                     15 5 0.300 2.000
2 6 80
1 2
5 4
0 0 0 1 1 1
0.900 0.300 0.600 0.500 0.800 0.500
1 0 1 0 1 0
1 1 1 1 1 1
```

Slice 0 keeps one wrong answer, slice 1 skips the small model, and five of six are right for 15.

## Understand The Problem

- A question with `conf` equal to the line stays with the small model.
- The line `2.0` saves the small model's price, so it is not the same as a very high line.
- The promise is about all questions, not about each slice.

> **Note:** Confidence means something else in every slice, so one line for the whole app wastes money.

## Coming Up With The Solution

### Example 1: two small slices

Slice 0 has three questions, small 1, big 3, `conf` 0.2, 0.5, 0.9; the small model is right only on the last, the big one always. Its lines cost 3, 6, 9 for 1, 2, 3 right. Slice 1 has one question, small 1, big 1; only the big model is right, so `2.0` costs 1 for 1 right. With `target` 75, three of four must be right: 6 + 1 = 7, lines 0.5 and 2.0.

**Why this example?** It shows a line in the middle and a slice that skips the small model.

### Brute force

Try all combinations of lines. Four slices with 700 lines each already give over 200 billion.

### Optimal

Sort a slice by `conf`; running sums give cost and right answers of every line. Then keep a table: for each number of right answers, the lowest cost of the slices from `g` on. A line shifts the next table by its right answers and adds its cost. Read the cheapest entry that keeps the promise, the largest count on a tie, and walk forward, taking the smallest line that fits the table.

## Writing The Solution

Read the input, call `cheapest_cascade`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 + n log n) and the extra space is O(G · n).

Common mistake: Buying the best right answers per paisa first. The last buy can overshoot, and two cheaper steps would have done.

**Between slices, only the count of right answers matters.**
