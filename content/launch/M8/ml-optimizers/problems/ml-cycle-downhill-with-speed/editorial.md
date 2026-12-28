## Problem

**Follow the weights down a bowl when each step keeps a share of the last velocity, and return every position.**

```text
Input         Output
2             10.00000000 -4.00000000
2 3 0.1 0.5   9.00000000 -2.00000000
10.0 -4.0     7.60000000 0.00000000
1.0 5.0       6.14000000 1.00000000
1 2 0.5 0.8   8.00000000
8             4.00000000
1.0           -1.20000000
```

In case 1 the second weight has velocity -20, then -20, then -10, so it goes from -4 to -2, 0 and 1. It passes the bottom because its speed is not zero there.

## Understand The Problem

- The path has one row more than there are steps, because the start is row 0.
- The velocity starts at 0, so the first step is a plain gradient step.
- Each coordinate has its own steepness and its own velocity.

> **Note:** Some books multiply the gradient by `1 - keep`. That only rescales the rate, but the numbers differ, so always check which form a library uses.

## Coming Up With The Solution

### Example 1: one weight on a gentle slope

Start 20, steepness 1, `lr` 0.1, `keep` 0.5. Gradient 20, velocity 20, weight 18. Gradient 18, velocity 10 + 18 = 28, weight 15.2. A plain step would have reached only 16.2.

**Why this example?** The pushes point the same way, so the second step is longer than the first.

### Brute force

Walk each coordinate alone with plain numbers. The work is the same count of steps, only slower in Python because every number is handled one at a time.

### Optimal

The next position depends on the last one, so the loop over the steps must stay. Inside it, all coordinates move at once: one line for the gradient, one for the velocity, one for the new row. Writing into a float table made beforehand keeps the start safe and avoids storing the same array again and again.

## Writing The Solution

Read the input, call `ride_down`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * d) and the extra space is O(steps * d).

Common mistake: Collecting `w` in a list while changing it in place with `-=`. Every entry of the list is then the same array, and all rows show the last position.

**Momentum is one extra array that adds up pushes which agree and cancels those which do not.**
