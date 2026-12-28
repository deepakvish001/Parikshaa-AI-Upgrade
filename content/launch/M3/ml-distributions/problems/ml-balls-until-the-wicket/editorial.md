## Problem

**For a bowler with a fixed chance per ball, describe the ball of her first wicket and the balls needed for a wanted chance.**

```text
Input     Output
1         5.000000
0.2 2 2   0.200000 0.800000
1 3       0.128000 0.512000
0.5 0.9   4 11
```

With p = 0.2 the chance of no wicket is 0.8, 0.64, 0.512, 0.4096 after 1 to 4 balls. It first falls to 0.5 or less on ball 4, so that is the answer for q = 0.5.

## Understand The Problem

- `k` counts the wicket ball too, so ball 1 has chance p.
- "Later than k" needs only that the first k balls are empty.
- The slack of 10^-12 decides only exact ties.

> **Note:** This is the geometric distribution. If no wicket has come in 10 balls, the wait from there is as long as at the start.

## Coming Up With The Solution

### Example 1: a half chance

Let p = 0.5 and q = 0.9. No wicket: 0.5, 0.25, 0.125, 0.0625 after 1 to 4 balls. We need 0.1 or less, so 4 balls. By logs: log 0.1 / log 0.5 = 3.32, rounded up 4.

**Why this example?** The walk and the logs give the same answer, and you see why we round up.

### Brute force

Multiply by 1 - p ball after ball. For p = 0.00001 and q = 0.999 that is 690,773 steps for one question.

### Optimal

Both chances are powers of 1 - p. For the fewest balls ask when (1 - p)^n is at most 1 - q plus the slack. Logs turn it into one division; the ceiling gives the first whole ball. With p = 1 the answer is 1.

## Writing The Solution

Read the input, call `wicket_waits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + r) and the extra space is O(m + r).

Common mistake: Rounding up without the slack. For p = 0.1 and q = 0.271 the division gives 3.0000000000000004, and the answer jumps to 4.

**Think of the chance that nothing has happened yet: it just shrinks by the same factor each time.**
