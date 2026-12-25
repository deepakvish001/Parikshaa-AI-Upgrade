## Problem

**Find the expected time until a drop on a ring lands in cup 0.**

```text
Input     Output
5 2       4
1 1 1 1
1 1 1 1
1 1 1 1
1 1 1 1
```

With equal weights and 5 cups, each jump hits the hole with probability 1/4, so the mean is 4.

## Understand The Problem

- The weights belong to the cup the drop leaves.
- A jump over cup 0 is allowed and does not end the walk.
- The answer is a fraction, printed modulo the prime.

> **Note:** Dividing by `v` is safe, because every weight is between 1 and 100.

## Coming Up With The Solution

### Example 1: the smallest ring, n = 3, all weights 1

From cup 1 the four jumps end in the cups 2, 0, 2, 0. So E1 = 1 + E2/2, and in the same way E2 = 1 + E1/2. Both are 2.

**Why this example?** Two different jumps end in one cup, and both times are linked through the ring.

### Brute force

A full matrix with Gauss elimination needs about n³ steps. For 50000 cups this is hopeless.

### Optimal

The equation of cup `i` links the cups i-2 to i+2. Solved for the last of them, it gives E(i+2) from the four before. Start with E(0) = 0 and three letters: x = E(1), y = E(2), z = E(n-1), which is also E(-1). Write every time as a·x + b·y + c·z + e and go around once. At the end E(n-1) must be z, E(n) must be 0 and E(n+1) must be x. Solve these three equations, then put x, y, z into the form of cup `s`.

## Writing The Solution

Read the input, call `expectedSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mercury-drop-on-cup-ring-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting the ring at the hole. The jumps between cup 1 and cup n-1 pass over it, so a plain band is wrong.

**A few letters turn a ring of equations into one walk.**
