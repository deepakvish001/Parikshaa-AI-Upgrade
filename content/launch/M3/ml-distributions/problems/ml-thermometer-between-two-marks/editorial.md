## Problem

**Give the height of a bell curve at one mark and the area under it between two marks, with six right digits even when the area is tiny.**

```text
Input          Output
1              7.978845608e-01 1.079819330e-01
2 37.00 0.50   3.413447461e-01 9.544997361e-01
37.00 38.00
37.50 36.00
```

The marks 37 and 37.5 are z = 0 and z = 1, so the chance is half of erf(1/√2) = 0.682689, which is 0.341345. The height at the mean is 0.398942 / 0.5 = 0.797885.

## Understand The Problem

- A density is a height, not a chance; it can be above 1.
- Dividing by `sd` keeps the whole area at 1.
- The order of the marks does not change the area.

> **Note:** The logs of such small chances are what a model is trained on. A chance rounded to 0 turns into a log of minus infinity.

## Coming Up With The Solution

### Example 1: marks 9 and 10 sd out

The chance left of z = 9 and left of z = 10 both print as 1.0, so their difference is 0. The right tails are about 1.13e-19 and 7.6e-24. Their difference is 1.13e-19, with all its digits.

**Why this example?** Both ways use the same formula on paper; only one survives rounding.

### Brute force

Add thousands of thin strips for each pair. With 20,000 pairs that is 40 million steps or more.

### Optimal

Turn the marks into z values and sort each pair. If the pair lies more to the left, mirror it: the bell is the same on both sides. If both marks are now right of the mean, subtract the two tails given by `erfc`. Otherwise the mean lies between them, and `erf` adds the two sides.

## Writing The Solution

Read the input, call `between_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Repairing only the right tail. Left of the mean `erfc` itself is close to 2, and the digits are lost there.

**Subtract small numbers from small numbers, never ones from ones.**
