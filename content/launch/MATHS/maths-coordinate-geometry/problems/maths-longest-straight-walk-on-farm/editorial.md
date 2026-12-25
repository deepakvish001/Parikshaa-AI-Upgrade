## Problem

**Find the longest run of steps that point the same way, and print its smallest step.**

```text
Input   Output
6       3 2 1
0 0
2 1
6 3
8 4
8 7
6 6
```

The moves are (2,1), (4,2), (2,1), (0,3) and (-2,-1). The first three reduce to (2,1), so the answer is 3 steps with step (2,1).

## Understand The Problem

- A step is the difference between two neighbouring pegs.
- The sign matters: (2,1) and (-2,-1) are opposite ways.
- The answer is at least 1, since there is at least one step.

> **Note:** A slope written as a decimal can round two different lines to the same number. A reduced pair of integers never does.

## Coming Up With The Solution

### Example 1: a turn and a longer stretch

Take pegs (0,0), (1,3), (3,9), (3,8). The moves are (1,3), (2,6) and (0,-1). Their gcds are 1, 2 and 1, so the reduced pairs are (1,3), (1,3) and (0,-1). The run is 2 for the first pair and then drops to 1. The answer is 2 1 3.

**Why this example?** The second move is longer than the first but points the same way, which only the reduced pair shows.

### Brute force

From every step, walk forward while the next step is parallel and not backwards. A straight walk of 30000 pegs costs about 450 million checks.

### Optimal

Reduce each step by the gcd. A direction has exactly one integer pair with gcd 1 and the same signs: if `(a, b)` and `(c, d)` are two such pairs on one ray, then `a·d = b·c`, and since `a` and `b` share no factor, `a` divides `c` and `c` divides `a`. So equal directions give equal pairs. Keep the current run and the best one, and replace the best only when strictly longer.

## Writing The Solution

Read the input, call `longestStraight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-longest-straight-walk-on-run]]

The time complexity is O(n log C) and the extra space is O(1) extra.

Common mistake: using `|dx|` and `|dy|`, or dropping the sign, so that turning back looks straight.

**A direction is a pair of integers with gcd 1.**
