## Problem

**For each metric, what is the smallest level at which each rule calls it a win?**

```text
Input                     Output
1                         0.084000000 0.020000000 0.400000000 0.084000000
4                         0.040000000 0.020000000 0.400000000 0.040000000
0.030 0.005 0.400 0.028
```

Under rule H 0.030 alone needs 0.06, but 0.028 stands before it and needs 0.084, so both wait until 0.084. Under rule F place 3 passes at 0.04 and takes place 2 along.

## Understand The Problem

- Rule H guards against even one false win; it is the strict one.
- Rule F keeps the share of false ones among the wins low.
- A fair value is never above 1.

> **Note:** With 20 metrics that all do nothing, at least one falls under 0.05 in about 64 percent of tests, if they are independent.

## Coming Up With The Solution

### Example 1: three p-values

`p` is 0.02, 0.5, 0.018. Sorted: 0.018, 0.02, 0.5. Rule H asks for 0.054, 0.04, 0.5, so the fair values are 0.054, 0.054, 0.5. Rule F asks for 0.054, 0.03, 0.5, so 0.03, 0.03, 0.5. In the order of `p`: H 0.054, 0.5, 0.054 and F 0.03, 0.5, 0.03.

**Why this example?** Both repairs are needed here, and the two rules move the numbers in opposite directions.

### Brute force

Try each level at which a rule can change its mind and run the whole rule there. With m metrics there are about m squared levels, far too many for 20,000.

### Optimal

Multiply the sorted p-values by $m, m-1, \dots, 1$ for H and by $m/i$ for F. H needs all earlier ones to pass: a running maximum from the front. F needs one later pass: a running minimum from the back. Cut at 1 and write each result to `order`.

## Writing The Solution

Read the input, call `fair_values`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: Reading `result[order]` in place of writing it. That sorts a second time and does not undo the first.

**Ask who a metric must wait for, and who can rescue it.**
