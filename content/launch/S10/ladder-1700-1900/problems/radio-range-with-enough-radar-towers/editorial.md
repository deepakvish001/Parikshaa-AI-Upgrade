## Problem

**For each question, find the smallest radio range that puts u and v in one group with k radar towers.**

```text
Input     Output
4 3 4     5
1 0 1 1   8
1 2 5     8
2 3 8     5
3 4 2
1 2 1
1 2 2
1 3 3
2 2 1
```

At range 5 towers 1 and 2 are together and hold 1 radar. At range 8 the group is everyone and holds 3 radars.

## Understand The Problem

- A larger range never removes a link.
- The group must hold both towers and at least `k` radars.
- Range 0 already works when `u = v` and that tower alone is enough.

> **Note:** A separate search for each question is too slow, but the way groups join is the same for all questions.

## Coming Up With The Solution

### Example 1: a line of towers

Towers 1, 2, 3, 4 with radars at 1 and 4, links of lengths 3, 7 and 2 along the line. Question: towers 1 and 2 with 2 radars. They meet at range 3 with 1 radar. At range 7 the group also takes 3 and 4, so the answer is 7.

**Why this example?** It shows that meeting and having enough radars are two different moments.

### Brute force

For each question try the ranges one by one and search. With 20000 questions and 30000 links this is far too slow.

### Optimal

Add links from short to long. When two groups join, hang the smaller one under the larger one and remember the length, and add one entry (length, radar count) to the larger one. The forest has height about log n. For a question climb from `u` and `v`, always from the side that joined earlier, keeping the largest length. Then check the history of this group for `k` radars; if it is not there, go to its parent and repeat.

## Writing The Solution

Read the input, call `smallestRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-range-with-enough-radar-run]]

The time complexity is O((m + q) log m) and the extra space is O(n + m).

Common mistake: stopping at the first range where u and v meet.

**Keep the history of joins, and questions about thresholds become short climbs.**
