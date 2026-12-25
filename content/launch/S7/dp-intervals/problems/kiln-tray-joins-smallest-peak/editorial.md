## Problem

**Find the lowest heat setting that still allows all blocks to be fused into one.**

```text
Input     Output
3         40
2 3 4 5
```

The faces are 2, 3, 4, 5. Fusing the left pair costs 24 and then the rest costs 40, so the peak is 40. Fusing the right pair first costs 60, which is worse. The answer is 40.

## Understand The Problem

- A firing needs the two outer faces and the shared one.
- After fusing, the shared face disappears.
- The setting must cover the largest single firing of the day.

> **Note:** The heats are not added. Only the biggest one matters.

## Coming Up With The Solution

### Example 1: a small face should stay until the end

Take faces 5, 1, 6, 4. Fusing blocks 1 and 2 needs 5 × 1 × 6 = 30, and then 5 × 6 × 4 = 120. Fusing blocks 2 and 3 first needs 1 × 6 × 4 = 24, and then 5 × 1 × 4 = 20. So the setting 24 is enough, because the small face 1 stays for the last firing.

**Why this example?** It shows how much the order can change the largest step.

### Brute force

Try every possible next firing, again and again. The number of orders grows like a factorial, far too many for 300 blocks.

### Optimal

For the faces `i` to `j`, the last firing uses some face `k` between them and needs `p[i] × p[k] × p[j]`. Before it, the two sides are fused on their own. The peak of this choice is the largest of `dp[i][k]`, `dp[k][j]` and that firing. Take the smallest peak over all `k`, filling spans from short to long.

## Writing The Solution

Read the input, call `lowestHeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-tray-joins-smallest-peak-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: finding the order with the smallest total heat and printing its largest step; the two goals can prefer different orders.

**The same split works for the largest step: replace the sum by a maximum.**
