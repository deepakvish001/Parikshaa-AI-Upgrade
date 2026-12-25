## Problem

**Count the seconds below T at which the dish points in one of the watched directions.**

```text
Input         Output
11 3 1 0 12   4
3
4 7 9
```

The dish runs through a loop of five directions. Two watched directions lie on it and each is met twice in twelve seconds.

## Understand The Problem

- The next direction depends only on the current one.
- When `a` is not `0`, the rule can be undone, so the whole path is one loop that starts at `x0`.
- A direction that is not on the loop adds nothing.

> **Note:** `a = 0` is the only case where the start is not part of the loop.

## Coming Up With The Solution

### Example 1: a short loop

Take p = 7, a = 2, b = 0 and x0 = 1. The dish goes 1, 2, 4 and repeats, so the loop has length 3. Direction 4 is first met at second 2. In T = 10 seconds it is met at 2, 5 and 8, which is 3 alerts. Direction 3 is not on the loop.

**Why this example?** It shows that a loop can be much shorter than p - 1, so the length must be computed.

### Brute force

Move second by second until a direction repeats, then count with the loop. One loop can be about 10^9 long, which is too slow and needs too much memory.

### Optimal

Solve a = 0 and a = 1 directly. Otherwise let f be the value that the rule keeps fixed. The distance x - f is multiplied by a every second. If x0 = f the dish never moves. If not, the loop length r is the smallest power with a^r = 1; divide p - 1 by its prime factors while the power stays 1. The first second of a watched direction is the exponent t with a^t equal to its shifted and scaled value. Store a^0 to a^(B-1) once. For each direction multiply by a^(-B) until it is in the table. With B near sqrt(r k) both parts cost about 10^6. Then the direction adds (T - 1 - t) / r + 1 if t < T.

## Writing The Solution

Read the input, call `countAlerts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweeping-dish-alert-seconds-run]]

The time complexity is O(sqrt(p · k) + sqrt(p)) and the extra space is O(sqrt(p · k)).

Common mistake: taking p - 1 as the loop length.

**One shared table makes many targets cheap.**
