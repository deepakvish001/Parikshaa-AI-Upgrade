## Problem

**Choose a mark for every evening with each change inside its range, so that the weighted distance from the wishes is as small as possible, and print the plan.**

```text
Input      Output
4          7
5 1        2 2 5 4
2 3 0 2
9 1 1 3
4 2 -1 1
```

The wishes are 5, 2, 9 and 4. Into evening 3 the mark must rise, so not every wish can be met. The plan misses wishes only on evenings of weight 1.

## Understand The Problem

- `lo_i` and `hi_i` limit the change, not the mark itself.
- The first mark is free.
- Any plan with the smallest cost is accepted.

> **Note:** Marks can leave the range of the wishes and can be negative.

## Coming Up With The Solution

### Example 1: three evenings

Take wishes 0, 6, 6 with weight 1 and a change of at most 2 each time. A plan 2, 4, 6 costs 2 + 2 + 0 = 4, and no plan does better.

**Why this example?** The first evening pays a little so that the later ones can come near their wish.

### Brute force

Keep the best cost of every possible mark, evening after evening. There are millions of marks and 25000 evenings, so this cannot run.

### Optimal

Let `f(x)` be the best cost when the current evening is at `x`. It is convex. Store its turning points left of the minimum in one heap and right of it in another, each with a weight. Allowing a change from `lo` to `hi` shifts the left heap by `lo` and the right heap by `hi`, so one number per side is enough. Adding the new wish puts it into both heaps. While the left top is above the right top, exchange the smaller weight between them and add the gap times that weight to the answer. Save the left top of every evening. Walk back and clamp that saved mark into the range the next mark allows.

## Writing The Solution

Read the input, call `wickPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-lamp-wick-evening-marks-run]]

The time complexity is O(n · W · log(n · W)), W is the largest weight and the extra space is O(n · W).

Common mistake: exchanging only once. A wish with a large weight may pass several turning points.

**Store a convex cost by its turning points, and rebuild the choice by clamping.**
