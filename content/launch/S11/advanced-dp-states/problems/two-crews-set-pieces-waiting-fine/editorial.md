## Problem

**Split the pieces between a fast and a half speed crew and order them so that the weighted finishing times add up to as little as possible.**

```text
Input   Output
4       44
3 1
1 2
2 4
4 4
```

Each crew takes two pieces, and the fines add up to 44.

## Understand The Problem

- `t[i]` is the senior time; the trainee needs twice as long.
- `w[i]` is paid for every hour until that piece is ready.
- Both crews work at the same time.

> **Note:** A crew may stay empty, though giving the trainee a short piece usually helps.

## Coming Up With The Solution

### Example 1: order inside one crew

One crew has two pieces, (10 hours, fine 1) and (1 hour, fine 5). Long first costs 10 + 55 = 65. Short first costs 5 + 11 = 16. In general piece a goes before b when t(a) times w(b) is smaller than t(b) times w(a).

**Why this example?** Two neighbours can be swapped without touching any other finishing time.

### Brute force

Try every order and both crews for each piece. This grows like a factorial and stops being possible near ten pieces.

### Optimal

The swap shows that each crew, on its own, should work in increasing `t / w`. The trainee doubles every time, so the same order holds there too. Sort once. Now read the pieces in that order; each one is appended to one of the crews. If the senior already has `a` hours and all pieces so far total `S`, the trainee has `2 · (S − a)` hours. So `a` alone is the state. Adding a piece gives fine `w · (a + t)` on the senior side, or `w · 2 · (S − a + t)` on the trainee side.

## Writing The Solution

Read the input, call `leastFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-crews-set-pieces-waiting-f-run]]

The time complexity is O(n · S + n log n), S is the sum of all times and the extra space is O(S).

Common mistake: Choosing the crew greedily. A choice that finishes one piece sooner can delay dearer pieces later.

**First let a swap fix the order, then let the DP make only the choices that remain.**
