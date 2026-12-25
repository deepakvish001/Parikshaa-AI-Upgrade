## Problem

**Choose a depth for each square so that the coins minus the payments for slides are as large as possible.**

```text
Input       Output
2 3 2 2 3   27
5 2
5 8
6 6
2 9
5 2
3 2
```

One square goes to depth 2 and all others to depth 1. That is 33 coins minus 3 for each of its two neighbours, so 27.

## Understand The Problem

- The payment looks at the sum of two depths, not at their difference.
- If `T < K`, one deep square alone can pay, even beside depth 0.
- The coins need not grow with the depth, so no greedy order helps.

> **Note:** Every loss is at least 0 when each square starts from its own best value.

## Coming Up With The Solution

### Example 1: two squares that want the same thing

Take two squares with `K = 2`, `T = 2`, `P = 5` and the coins 4 and 7 in both. Alone each wants depth 2, together 14, but the sum 4 is two above `T` and costs 10. Depths 2 and 0 bring 7. Depths 1 and 1 bring 8 and cost nothing. The answer is 8.

**Why this example?** Changing only one square does not lead from 2, 2 to 1, 1 by the best steps.

### Brute force

There are `(K+1)^(R·C)` choices, for 144 squares more than any computer can try.

### Optimal

Give each square a chain of `K + 1` links from source to sink. Cutting link `d` means depth `d` and costs the best value minus `g_d`. A cut can charge for a pair when one node is on the source side and the other on the sink side. So colour the table like a chessboard and turn the chains of white squares around. Now "at least x deep" is the source side for dark squares and the sink side for white ones. The amount `a + b - T` is the number of `x` with `a ≥ x` and `b ≥ T + 1 - x`. Give each such `x` a link of size `P`. When `x` or `T + 1 - x` is below 1, use the source or the sink. The answer is the sum of best values minus the minimum cut.

## Writing The Solution

Read the input, call `bestDig`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:digging-depths-that-do-not-sli-run]]

The time complexity is O(flow on R·C·K nodes and about 3·R·C·K links) and the extra space is O(R·C·K).

Common mistake: colouring by the number of the square, or leaving out the links to source and sink.

**If a cost comes from two things being on the same side, flip one of them.**
