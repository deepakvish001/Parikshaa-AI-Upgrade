## Problem

**Count the ways to use exactly n crates in at least two rows that grow by d, with a top row of at least m.**

```text
Input    Output
30 2 2   3
```

With 30 crates and step 2, the row counts 2, 3 and 5 give a whole top row of at least 2. Four rows give 4.5, and six rows need at least 42 crates.

## Understand The Problem

- A stack is fixed by two numbers: the rows `k` and the top row `a`.
- It uses `k·a + d·k(k−1)/2` crates.
- One row is not a stack, so `k` starts at 2.

> **Note:** For one `k` there is at most one `a`, so we only count the good values of `k`.

## Coming Up With The Solution

### Example 1: nine crates, step one

Take `n = 9`, `d = 1`, `m = 1`. With 2 rows, the step takes 1 crate and 8 are left: top row 4, giving `4, 5`. With 3 rows the steps take 3 and 6 are left: top row 2, giving `2, 3, 4`. With 4 rows the steps take 6 and 3 are left, fewer than 4 rows need. The answer is 2.

**Why this example?** It shows both ways a value of k is rejected or accepted, and where the loop must stop.

### Brute force

Try every top row from m and add rows until the sum reaches n. With n near 10^12 that is about 10^12 tries, far too slow.

### Optimal

Look from the other side. There are very few row counts, because the steps alone need `d·k(k−1)/2 ≤ n`. So `k` is at most about 1.4 million. Keep `rest = n − d·k(k−1)/2`; going from `k` to `k+1` rows subtracts `d·k`. While `rest ≥ k·m`, count `k` when `rest` is divisible by `k`.

## Writing The Solution

Read the input, call `countStacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loading-bay-stepped-crate-stac-run]]

The time complexity is O(√(n/d)) and the extra space is O(1).

Common mistake: stopping at `k·k ≤ n`. With `d = 1` the number of rows can reach about `√(2n)`, which is larger.

**When one unknown can be huge and the other cannot, loop on the small one.**
