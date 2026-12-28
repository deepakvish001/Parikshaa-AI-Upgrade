## Problem

**Find, for each passenger, the seat whose turn brings the vector closest to its noisy copy.**

```text
Input           Output
1               1 0.005050
2 2 4 10        3 0.006285
1 0 0.5 0.9
2 1 -2.2 -0.7
```

Turning (1, 0) by one radian gives (0.540, 0.841). The gaps to (0.5, 0.9) are 0.040 and 0.059, and their squares add up to about 0.005.

## Understand The Problem

- Seats start at 0, and seat 0 means no turn.
- A vector of zeros looks the same on every seat, so the answer is seat 0.
- The miss is a squared distance; no root is taken.

> **Note:** The fast pair alone tells neighbours apart but comes round about every 6 seats. The slow pairs say which round it is. Together they fix the seat, as the hands of a clock do.

## Coming Up With The Solution

### Example 1: one pair, two seats

Take (3, 0) and the copy (2, 2). The cosine number is 3 · 2 + 0 · 2 = 6, the sine number 3 · 2 - 0 · 2 = 6. Seat 0 agrees by 6, seat 1 by 6 · 0.540 + 6 · 0.841 = 8.29. Seat 1 wins, with miss 9 + 8 - 2 · 8.29 = 0.42.

**Why this example?** The two numbers are computed once and serve both seats.

### Brute force

Turn every vector to every seat. That is 4 million pairs times `d` channels: too slow in a loop, and too much memory as one big array.

### Optimal

The miss is `|x|² + |y|² - 2 · agreement`, so look for the largest agreement. For the pair (a, b) against (e, f) it is `(ae + bf) cos + (af - be) sin`. Tables `(n, d/2)` times tables `(d/2, P)` give all agreements at once, and `argmax` returns the first largest.

## Writing The Solution

Read the input, call `find_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n P d) and the extra space is O(n P).

Common mistake: Writing `be - af` for the sine part. That is a turn backwards, and seat 0 still comes out right.

**Separate what depends on the vector from what depends on the seat, and one matrix product tries every seat.**
