## Problem

**Measure how far two groups of job words lean apart, and how often blind regrouping leans at least as far.**

```text
Input     Output
1         1.600000 0.960769 0.333333
2 1 1 2
1 0
0.6 0.8
0 1
0.8 0.6
1 0
0 1
```

The leans 1, -0.2, -1, 0.2 give the gap 1.6 and the effect 0.8 / 0.832666 = 0.960769. Two of six ways reach the gap, so the chance is 0.333333.

## Understand The Problem

- The gap uses sums, the effect uses means; only the effect is free of the group size.
- The chance looks to one side only: a very negative gap gives a chance near 1.
- The real grouping always counts, so the chance is never 0.

> **Note:** With $n = 2$ the smallest chance is 1/6. A few words can never prove much, however large the effect looks.

## Coming Up With The Solution

### Example 1: two words in each group

Leans 0.5, 0.3 against 0.1, -0.1. The gap is 0.8 - 0 = 0.8. All leans add up to 0.8, so a new group with sum $q$ has the gap $2q - 0.8$. The six sums are 0.8, 0.6, 0.4, 0.4, 0.2, 0, and only 0.8 gives a gap of 0.8. The chance is 1/6.

**Why this example?** It shows that one sum for each way is enough.

### Brute force

Try all $2^{2n}$ masks and add up both groups each time. For $n = 10$ that is about a million masks, of which 184,756 have ten ones, with 20 additions each.

### Optimal

Make all vectors length 1. Two matrix products and a mean over the people words give the $2n$ leans. List all choices of $n$ places with `combinations`, put them in one index table, and take the row sums of `lean[picks]`. Twice the sum minus the total is the gap of each way. Compare with a small allowance, because equal gaps can differ in the last bits.

## Writing The Solution

Read the input, call `lean_test`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C(2n, n) · n + n · (a + b) · d) and the extra space is O(C(2n, n) · n).

Common mistake: Counting only larger gaps. Then the real grouping is missing, and the clearest lean gets a chance of 0, which no finite test can claim.

**Reduce each word to one number, then let every regrouping vote.**
