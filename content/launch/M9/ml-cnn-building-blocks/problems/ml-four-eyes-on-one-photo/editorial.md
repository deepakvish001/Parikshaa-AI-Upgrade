## Problem

**Run four branches side by side on one input, join them by channel, and bring the gradient of the joined output back to the input.**

```text
Input             Output
1                 2 6
1 1 1 2 1 1 1 1   0 1
1 3               3 0
2                 3 3
0 0 0             3 6
1 0 -1
0 0 0
0 0 0 0 0
0 0 0 0 0
1 0 0 1 0
0 0 0 0 0
0 0 0 0 0
1
1 1
5 1
1 4
2 1
```

The number 3 wins both windows of the pooling branch, so its place collects 2 + 1 from that branch alone.

## Understand The Problem

- Joining adds nothing up: every output channel belongs to exactly one branch.
- The input is read four times, so its gradient is a sum of four parts.
- The pooling window is cut at the border; the kernels see zeros there.

> **Note:** The last cut at 0 comes after joining or before it, the result is the same, because it works on each number alone.

## Coming Up With The Solution

### Example 1: a scan of three dots

x = 1, 4, 4. The pooling branch with weight 1 gives 4, 4, 4. With g = 1, 2, 3 the first window (1, 4) sends 1 to the middle dot. The next window has 4 twice; the first one wins, so 2 goes to the middle too. The last window (4, 4) sends 3 to the middle. The gradient is 0, 6, 0.

**Why this example?** It has a tie in two windows, where the rule decides who gets the gradient.

### Brute force

Compute each output number with loops and send its gradient to all inputs it used. The largest case needs about 10 million products each way.

### Optimal

Join and cut the raw results. Set g to 0 where the output is 0 and split it at the channel borders. In a kernel branch, input place q was used by output place q − d with weight K[d]; that is a slide with the turned kernel, and with input and output channels swapped. For pooling, compare nine shifted copies of the scan, remember the first winner, and add each gradient back at its shift. Then add all four parts.

## Writing The Solution

Read the input, call `four_eyes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N C H W (A + 9 B + 25 D + E)), as whole-array sums and the extra space is O(9 N C H W + size of the output).

Common mistake: Padding the pooling branch with zeros. Where all numbers are negative, the empty border wins and the gradient disappears.

**What is joined on the way there is split on the way back, and what is shared is added up.**
