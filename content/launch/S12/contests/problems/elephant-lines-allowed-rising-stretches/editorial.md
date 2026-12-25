## Problem

**Count the orders of n heights in which every maximal rising stretch has an allowed size.**

```text
Input   Output
4 1     5
2
```

With only size 2 allowed for 4 elephants, choose the first pair in 6 ways and remove the one that gives a sorted line: 5.

## Understand The Problem

- A stretch is maximal: it ends only at a drop or at the end.
- All heights differ, so only their order matters.
- The count is taken modulo 998244353.

> **Note:** Saying a stretch is exactly of size s needs drops around it, and drops are what make direct counting hard.

## Coming Up With The Solution

### Example 1: undoing the missing drop

For 3 elephants with only sizes 1 and 2: cutting into forced blocks, a stretch of size 3 can be 1+1+1, 1+2, 2+1 or 3. Weights 1, 0 and -1 for block sizes 1, 2 and 3 give 1 + 0 + 0 - 1 = 0, so it is not counted.

**Why this example?** A stretch of a forbidden size must add up to zero over all its cuttings.

### Brute force

Build every order. It stops being possible near 12 elephants.

### Optimal

Force each block to rise and put no rule between blocks: the number of ways is the binomial choice of heights for each block. An order whose real stretches have sizes r1, r2, ... is then counted by every cutting of every stretch. Choose block weights w so that all cuttings of size s add up to 1 for allowed sizes and 0 otherwise. In series form that is W/(1-W) = S, so W = S/(1+S), found by `w[s] = allowed[s] - sum of allowed[j]·w[s-j]`. Then add the last block: divide by factorials and each new length is a single sum. Total O(n²).

## Writing The Solution

Read the input, call `countLineups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:elephant-lines-allowed-rising-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: using the allowed sizes themselves as block weights, which counts lines where two blocks fuse.

**Count loose blocks, then choose weights that leave exactly the stretches you want.**
