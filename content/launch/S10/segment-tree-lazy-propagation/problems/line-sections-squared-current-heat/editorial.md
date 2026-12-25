## Problem

**Change the current of a range and report the sum of res times current squared over a range.**

```text
Input      Output
3 4        30
2 1 3      21
1 4 2      1
2 1 3
1 1 2 -3
2 1 3
2 2 2
```

The first answer is 2·1 + 1·16 + 3·4 = 30. After adding -3 to sections 1 and 2 the currents are -2, 1, 2, giving 21. Section 2 gives 1.

## Understand The Problem

- `res` never changes, only `cur` does.
- Current can be negative and its square is still positive.
- The answer needs 64 bits.

> **Note:** The new heat cannot be found from the old heat alone.

## Coming Up With The Solution

### Example 1: two sections

Take res 2 and 3 with currents 1 and 5. The sums are R = 5, S = 17 and Q = 77. Add 2: Q = 77 + 4·17 + 4·5 = 165, which is 2·9 + 3·49.

**Why this example?** It shows that three numbers are enough to update a whole block at once.

### Brute force

Change and add one section at a time, about 1 billion steps at the largest size.

### Optimal

Expand r(a + x)² = r a² + 2x r a + x² r. So a node keeps R, S and Q. Adding x changes Q by 2xS + x²R and S by xR. The pending additions simply add up, and are pushed to the children before they are used.

## Writing The Solution

Read the input, call `heatLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:line-sections-squared-current-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: updating S before Q. Then Q uses the new S and grows too much.

**When a formula under an update needs extra sums, store those sums in the node too.**
