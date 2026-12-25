## Problem

**Find the largest XOR value that can be made from the first list and also from the second.**

```text
Input   Output
1       5
1 2
5
8 5
```

The first list makes 0 and 5. The second makes 0, 8, 5 and 13. The largest common value is 5.

## Understand The Problem

- Each workshop chooses its own set.
- A common value is in both XOR spans.
- 0 is always common, so there is always an answer.

> **Note:** The common values form a span too, but it need not contain any single template.

## Coming Up With The Solution

### Example 1: a shared value with no shared template

Let the first list be 8 and 3, the second 11 and 4. Neither list has a number of the other, yet `8 ^ 3 = 11`. So 11 is common.

**Why this example?** Comparing templates or basis vectors one by one would miss it.

### Brute force

List every pattern of both sides. With 60 independent templates that is `2^60`.

### Optimal

Keep one basis for both lists. Every stored vector also keeps the XOR of the first-list values inside it; second-list values enter with part 0. Insert the first list, then the second. If a second-list value reduces to zero, then the used first-list values XOR to the same number as the used second-list values, so the kept part is common. A basis of these parts spans the whole intersection, because the number of them matches the dimension formula. Take its maximum from the top bit.

## Writing The Solution

Read the input, call `widestCommon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:widest-width-both-shops-make-run]]

The time complexity is O((x + y) · 60) and the extra space is O(60).

Common mistake: taking the smaller of the two maximum values. That number may not exist on the other side.

**To intersect two spans, eliminate them together and remember which part came from one side.**
