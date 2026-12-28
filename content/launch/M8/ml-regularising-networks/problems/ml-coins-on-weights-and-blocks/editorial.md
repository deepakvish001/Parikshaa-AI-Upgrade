## Problem

**Run a stack of residual blocks, with random wires cut and random blocks skipped in training, and everything on in the test.**

```text
Input             Output
1                 3.66666667 0.00000000
2 2 2             2.00000000 10.00000000
train 0.50 0.50
1 0
0 2
1 0
0 1
0 0
0.1 0.9
0.2 0.7
0.7 0.2
1 1
0 1
1 0
0.6 0.4
0.2 0.9
0.9 0.3
```

Row 1 passes block 1 with 1/0.75 of the added 2 and leaves out block 2, so it ends at 3.666667 and 0.

## Understand The Problem

- The coins are given, so the answer is fixed.
- A skipped block adds nothing. The row itself is never lost.
- Later blocks are skipped more often: the chance falls evenly to `last_keep`.

> **Note:** The early blocks make features that all others need, so they are kept most of the time.

## Coming Up With The Solution

### Example 1: three blocks

With `last_keep` 0.4 and 3 blocks the chances are 0.8, 0.6 and 0.4. A row holds 5 and each block would add 2. The draws are 0.7, 0.9 and 0.3. Block 1 is used: 5 + 2/0.8 = 7.5. Block 2 is skipped. Block 3 is used: 7.5 + 2/0.4 = 12.5.

**Why this example?** It shows that a block that is rarely used adds more when it is, so the average stays right.

### Brute force

Follow each row alone and sum over every wire. It costs L · n · d² steps in Python, millions for a small batch.

### Optimal

Loop only over the blocks. Thin the matrix out once, divide it by `wire_keep`, and push the whole batch through one product. Then multiply the added part by a column holding 0 or `1 / p` for each row, and add it to the rows.

## Writing The Solution

Read the input, call `run_blocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L · n · d^2) and the extra space is O(n · d + d^2).

Common mistake: Multiplying the whole result by the coin. Then a skipped block turns the row into zeros, and every block after it works on nothing.

**Drop what a block adds, never the road that goes past it.**
