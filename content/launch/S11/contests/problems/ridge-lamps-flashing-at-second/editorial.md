## Problem

**Lamps with periods are switched on and off, and we count the lamps that flash at a given second.**

```text
Input   Output
7       2
1 3 1   3
1 2 1   2
3 7 0
1 7 0
3 7 0
2 2 0
3 7 0
```

At second 7 the lamps (3,1), (2,1) and later (7,0) all flash. So the answers are 2 and 3, and 2 after lamp 2 is switched off.

## Understand The Problem

- A lamp flashes at t when t mod p equals r, because r is smaller than p.
- Questions and changes are mixed.
- Seconds of questions are at most 100000.

> **Note:** A lamp with period above 320 flashes at most 312 times.

## Coming Up With The Solution

### Example 1: Two kinds of lamp

With B = 10, a lamp (4, 1) goes to the table at row 4, cell 1. A lamp (30, 2) is written into the seconds 2, 32, 62 and so on. A question for second 62 reads 1 from the array and then looks in row 4 at cell 62 mod 4 = 2, which is empty. The answer is 1.

**Why this example?** It shows that each lamp is stored in only one of the two places.

### Brute force

Testing every lamp for every question costs about 30000 · 30000 tests, far over the limit.

### Optimal

Choose B = 320. For p ≤ B keep a counter for every pair (p, r); a change is one step and a question sums B counters. For p > B add the change to every second r, r+p, … up to 100000; that is at most about 312 steps and the question reads one cell. Each event costs about 320 steps.

## Writing The Solution

Read the input, call `countFlashes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ridge-lamps-flashing-at-second-run]]

The time complexity is O(q · √T) and the extra space is O(B^2 + T + q).

Common mistake: Keeping a flag instead of a counter, or letting the loop stop before second 100000.

**When one method is slow for small values and another for large ones, use both and pick the border near the square root.**
