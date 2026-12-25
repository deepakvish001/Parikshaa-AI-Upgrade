## Problem

**For each question, count the routes of n minutes that end on server t.**

```text
Input   Output
3 2 3   1
011     2
100     2
001
100
101
010
2 3
4 1
5 1
```

In the first sample the table changes every minute between two tables. Counting server by server gives (0,1,1) after minute 1 and (1,1,1) after minute 2.

## Understand The Problem

- One minute turns the counts `v` into `v · T`, where `T` is that minute's table.
- Matrices do not commute, so the tables are multiplied in rota order.
- `n` can be 10^18, so single minutes cannot be walked.

> **Note:** The rota product is the same matrix every round, and powers of one matrix can be applied in any order among themselves.

## Coming Up With The Solution

### Example 1: a rota of 3 tables and 8 minutes

8 = 2 · 3 + 2. Apply the product of tables 1, 2, 3 twice, then table 1, then table 2. The leftover tables are the first two, not the last two.

**Why this example?** It shows where the leftover minutes sit.

### Brute force

Move the counts one minute at a time for every question. With n near 10^18 it never finishes.

### Optimal

Keep the products of the first r tables for every r. The last one is the whole rota P. Square P up to 2^59. For a question, start with the vector of server 1, push it through the powers named by the bits of `n // L`, then through the first `n % L` tables. Vector times matrix costs only m² a step.

## Writing The Solution

Read the input, call `callRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:video-call-hops-on-server-rota-run]]

The time complexity is O((L + 60) · m³ + q · 60 · m²) and the extra space is O((L + 60) · m²).

Common mistake: applying the leftover minutes first, or storing `n` in 32 bits or in a JavaScript Number.

**A repeating rule becomes one fixed matrix per period.**
