## Problem

**Measure the mean squared error of a centred and a shifted ruler on the same values and say which is smaller.**

```text
Input                      Output
1                          0.273333333 0.040000000 shifted
4 3
-2.000 5.000 2.400 1.000
```

The shifted ruler has gap 1 and misses only 2.4, by 0.4, so its error is 0.04; the centred gap of 5/3 misses three values.

## Understand The Problem

- The centred ruler uses $2^b - 1$ marks, so that both sides are equal; the shifted one uses all $2^b$.
- Both rulers have a mark at exactly 0.
- The error is a mean of squares, so one large miss weighs more than many small ones.

> **Note:** Weights are usually spread evenly around 0 and get a centred ruler. The outputs of ReLU are never negative, so a centred ruler would waste half its marks on them.

## Coming Up With The Solution

### Example 1: marks in a short test

Values 0, 3 and 6 with 2 bits. Centred: the only marks are -6, 0 and 6, so 3 is off by 3 and the error is 9 / 3 = 3. Shifted: the marks are 0, 2, 4 and 6, so 3 is off by 1 and the error is 1 / 3.

**Why this example?** All values are on one side of 0, where the two rulers differ the most.

### Brute force

Loop over the values and round each one on both rulers. The cost is the same order, but every step is a Python step.

### Optimal

Work with whole arrays. For the centred ruler take the largest size, divide, round and multiply back. For the shifted ruler widen the ends to hold 0, round the zero point, code, clip and read back. Compare the two means with the small margin of the statement.

## Writing The Solution

Read the input, call `two_rulers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `x.max()` where the largest size is needed. With values like -20 and 3 the ruler ends at 3 and cuts the -20 off.

**The best ruler is the one whose marks lie where the data is.**
