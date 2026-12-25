## Problem

**Move every robot to a new spot so that all steps together are exactly K, or say it cannot be done.**

```text
Input   Output
3       10 9 4 5 6 3 8 7 2 1
10 40   2 3 4 1 6 5
6 8     -1
3 2
```

In the first case robots 1 and 10 swap for 18 steps, robots 2 and 9 for 14, and the other six move for 8 steps, 40 in all.

## Understand The Problem

- The answer lists the new spot of each robot in order.
- No number may sit at its own index.
- There are many right answers.

> **Note:** Each step to the right is paid back by a step to the left, so K is even. Every robot moves, so K is at least n, and at least n+1 when n is odd. Sending robots as far as possible gives n²/2 rounded down.

## Coming Up With The Solution

### Example 1: a case where swapping the ends is a trap

Take 8 robots and 16 steps. Swapping the ends costs 14 and leaves 2 steps for 6 robots, but 6 robots need at least 6. So first swap spots 7 and 8, which costs 2. Now 6 robots need 14, and that is found by trying their orders, for example 5 4 6 2 1 3.

**Why this example?** It shows that the greedy choice must check what is left for the inside.

### Brute force

Try all arrangements and check both rules. This is n factorial work and stops being possible near 10 robots.

### Optimal

Let m spots be left. If K is at most 2m-2, rotate a block of K-m+2 spots, which costs 2(K-m+2)-2, and swap the other spots in pairs, which costs one step each. The total is exactly K. Otherwise swap the two ends for 2m-2, if the inner m-2 spots can still use the rest. If they cannot, swap the last two spots for 2 steps and try again. When at most 7 spots are left, try every order of them.

## Writing The Solution

Read the input, call `newSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toy-robots-all-change-spots-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Swapping the ends without checking the smallest total of the inside, or forgetting that K and n² do not fit in 32 bits.

**Know the smallest and largest total first, and keep the remaining task inside that range.**
