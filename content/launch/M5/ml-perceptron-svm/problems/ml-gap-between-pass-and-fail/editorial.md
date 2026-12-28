## Problem

**Measure how close the closest student is to a border, name those students, and slide the border to its best place.**

```text
Input     Output
2         0.400000000 -16.000000000 1.200000000
4 2 -12   3
3 4       -2.000000000 0.000000000 -1.000000000
4 3 1     2
2 4 1
0 1 -1
2 1 -1
3 1 1
1
2 1
-1 1
1 -1
```

The fourth student is only 2 / 5 = 0.4 away. After the slide the second and the fourth student are both 1.2 away.

## Understand The Problem

- A signed distance is negative when the student is on the wrong side.
- Several students can share the smallest distance; all are listed.
- The new `b` may be a half, and the largest gap may be negative.

> **Note:** Writing the border with `2w` and `2b` gives the same border. The scores double, but the distances do not change, because the length of `w` doubles too.

## Coming Up With The Solution

### Example 1: one number for each student

`w` is 2, `b` is -6. Passes at 4 and 6, fails at 1 and 2. Signed scores are 2, 6, 4 and 2. The length is 2, so the gap is 1, at the pass 4 and the fail 2. The best border is at 3, which is where it is now.

**Why this example?** It shows that the best place always has a closest student on each side.

### Brute force

Work out each score with plain loops and sort. It is correct, but it needs `n` times `d` slow steps.

### Optimal

Compute `X @ w` once. Multiply by the labels after adding `b` and take the minimum; compare whole numbers, and divide by the length only at the end. For the slide, only the lowest pass and the highest fail matter. A larger `b` helps the first and hurts the second equally, so the smaller of the two distances is largest when they are equal. That is the middle.

## Writing The Solution

Read the input, call `gap_of_the_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n).

Common mistake: Comparing distances after the division to find ties. Whole numbers are equal or not; rounded fractions may differ in the last digit.

**The gap belongs to the closest student, not to the average one.**
