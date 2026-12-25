## Problem

**For each stretch, count how many hook and eye pairs of equal size it holds.**

```text
Input            Output
6 4              3
2 -2 -3 2 3 -2   1
1 6              1
2 4              0
3 5
4 4
```

The whole row 2 -2 -3 2 3 -2 has two hooks and two eyes of size 2 and one of each of size 3, so three clasps. The shorter stretches keep only one size that has both sides.

## Understand The Problem

- The answer for a stretch is the sum over sizes of min(hooks, eyes).
- Orders are independent and all known before the first answer.
- Positive numbers are hooks, negative numbers are eyes.

> **Note:** A single half changes only the term of its own size, and by at most 1.

## Coming Up With The Solution

### Example 1: one size arriving half by half

Take halves 4, 4, -4, -4 and grow the stretch. After the first two hooks there is no eye, so the count is 0. The first eye makes 1 clasp. The second eye makes 2. Now remove the first hook: one hook and two eyes remain, so the count falls back to 1.

**Why this example?** It shows exactly when the count moves: only when the side that changes is the smaller one.

### Brute force

Count every stretch from scratch. Long stretches and 30000 orders give about 900 million steps.

### Optimal

Sort the orders by the block of the left end, and inside a block by the right end, turning direction in every other block. Move the two ends to each order in turn. When a half `x` enters, the count rises if `have[x] < have[-x]` before. When it leaves, the count falls if `have[x] < have[-x]` after. Store each answer at its original place.

## Writing The Solution

Read the input, call `claspCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clasp-halves-on-the-bench-run]]

The time complexity is O((n + q) · √n) and the extra space is O(n + q).

Common mistake: using `<=` on removal, so a clasp is lost although the other side was the smaller one.

**If one element changes the answer in constant time and the queries are offline, reorder the queries.**
