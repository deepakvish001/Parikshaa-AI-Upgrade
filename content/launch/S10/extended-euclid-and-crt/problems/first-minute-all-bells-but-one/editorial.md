## Problem

**Find the first minute at which all bells, except possibly one, ring.**

```text
Input   Output
3       5
4 1
6 3
5 0
```

Dropping bell 1 gives minute 15, dropping bell 2 gives minute 5, and dropping bell 3 gives minute 9. The smallest is 5.

## Understand The Problem

- Bell `i` rings at minutes with remainder `r_i` by `p_i`.
- At most one bell may be silent at the start of the festival.
- The minute 0 counts.

> **Note:** A minute with all bells ringing is also found when any one bell is left out.

## Coming Up With The Solution

### Example 1: a single odd bell

Take periods 3, 4, 5 with remainders 2, 3, 0. Without bell 3 the first minute is 11, without bell 2 it is 5, and without bell 1 it is 15. The answer is 5.

**Why this example?** All three would need minute 35, so leaving one out matters even without any clash.

### Brute force

Try minute after minute. The lcm can be 10^18.

### Optimal

The merge of congruences works in any order, and two merged results can be merged again. So build `after[i]`, the merge of bells `i` to `n`, from the right. Walk from the left with the merge of the bells before `i`, and join it with `after[i+1]`. An impossible result stays impossible. Each bell costs three merges.

## Writing The Solution

Read the input, call `firstMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-minute-all-bells-but-one-run]]

The time complexity is O(n · log) and the extra space is O(n).

Common mistake: dropping the first bell that clashes. The wrong bell may be an earlier one.

**All but one is a job for prefixes and suffixes.**
