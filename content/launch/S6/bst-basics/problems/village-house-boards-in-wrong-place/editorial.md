## Problem

**Count the houses whose number breaks the plan with some house above them.**

```text
Input    Output
6        2
50 2 3
30 4 5
80 6 0
20 0 0
60 0 0
45 0 0
```

60 is larger than the 50 above it on the left side, and 45 is smaller than the 50 above it on the right side. So two houses are wrong.

## Understand The Problem

- A house is judged by every house above it.
- The painted numbers are used as they are.
- Equal numbers break the rule.

> **Note:** A check of each parent and child pair is not enough, and a single yes or no is not what is asked.

## Coming Up With The Solution

### Example 1: a wrong house in the middle

Take 10, its left child 20, and the left child of that, 15. The 20 is wrong since it must be below 10. The 15 is below 20 but not below 10, so it is wrong too. The answer is 2.

**Why this example?** The wrong 20 must not loosen the limit for the house below it.

### Brute force

From each house walk up to the first one and test every pair. In one long lane that is about 450 million steps.

### Optimal

Visit houses from the top with a stack, carrying two limits. A house is wrong when its number is not strictly between them. For the left child the upper limit becomes the minimum of the old one and this number; for the right child the lower limit becomes the maximum.

## Writing The Solution

Read the input, call `wrongBoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-house-boards-in-wrong-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: setting the limit to the parent's number without min or max.

**Limits only get tighter as you go down.**
