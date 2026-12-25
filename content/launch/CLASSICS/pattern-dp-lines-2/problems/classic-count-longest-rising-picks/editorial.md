## Problem

**Count the sets of tests that give the longest strictly rising chart.**

```text
Input            Output
5                3
40 70 55 55 80
```

The best length is 3. The charts are 40 55 80 with either copy of 55, and 40 70 80, so three in all.

## Understand The Problem

- A chart is a set of test numbers, so two equal marks at different places make different charts.
- Strictly higher means equal marks never follow each other.
- The answer is wanted modulo `1000000007` because it can have hundreds of digits.

> **Note:** The count belongs only to charts of the largest length. Shorter charts are never counted.

## Coming Up With The Solution

### Example 1: two copies of one mark

Take marks 2, 6, 6, 9. Ends: 2 has length 1, one way. Each 6 has length 2, one way. The 9 has length 3 and collects one way from each 6, so 2 ways. Only the 9 has length 3, so the answer is 2.

**Why this example?** It shows that counts are added when two earlier tests give the same length.

### Brute force

Try every set of tests and check which are rising. With 3000 tests there are 2^3000 sets, so this is only good for checking small inputs.

### Optimal

A longest chart ending at test `i` is a chart ending at a smaller earlier mark, plus test `i`. So keep `length[i]` and `ways[i]`. Look at every earlier `j` with a smaller mark: if `length[j] + 1` is larger, copy `ways[j]`; if it is equal, add `ways[j]`. Finally add `ways[i]` for every `i` whose length is the largest.

## Writing The Solution

Read the input, call `countCharts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-count-longest-rising-p-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: reporting the count of one end only. Many different tests can end a longest chart.

**Whenever a question asks how many best answers exist, carry a count beside the best value.**
