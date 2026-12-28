## Problem

**Raise $D$ one row at a time and report after each sweep how close the cost is to the best possible.**

```text
Input       Output
1           0.500000000 0.500000000 0.000000000
2 1 2 1 1   0.500000000 0.500000000 0.000000000
1 1         1.000000000
2 1
```

With w = 1 both rows have a margin of 1 or more, so P is only 0.5, and D = 1 - 0.5 is the same.

## Understand The Problem

- $D$ never falls, because each step picks the best value for its row.
- $P$ can rise from one sweep to the next, so the gap uses the smallest one.
- A row of zeros costs $C_i$ in $P$ and gives $C_i$ in $D$: it never changes the gap.

> **Note:** In one number $a_i$, $D$ is a parabola that opens downwards. Cutting its top to the allowed interval is exactly right, no step size is needed.

## Coming Up With The Solution

### Example 1: one leak row 2 with cap 0.1

The slope at the start is 1, the size is 4, so the top is at 0.25. It is cut to 0.1. Then $w$ is 0.2. $P$ is 0.02 + 0.1 times 0.6 = 0.08, $D$ is 0.1 - 0.02 = 0.08. The gap is 0.

**Why this example?** The number is at its cap and still the answer is the best one.

### Brute force

Use the table of all dot products and add up a whole line of it for each visit. For 1200 rows and 50 sweeps that is 72 million products in plain Python.

### Optimal

Keep `w` equal to $w(a)$ all the time. A visit needs `row @ w`, one division, two cuts, and `w += change * row`. After the sweep one matrix product gives all margins, and the sum of `a` minus half of `w @ w` gives $D$.

## Writing The Solution

Read the input, call `climb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · n · d) and the extra space is O(n · d).

Common mistake: Working out all slopes at the start of the sweep and changing all numbers at once. Similar rows then all push the same way and overshoot.

**Climb the second problem, and it tells you when to stop the first.**
