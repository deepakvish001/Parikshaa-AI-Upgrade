## Problem

**Order the crates so that the largest delay is as small as possible, opening the top crate first.**

```text
Input    Output
5        1
0 3 4
1 2 9
0 4 6
0 1 30
2 2 10
```

Crate 2 lies on crate 5 and crate 1 on crate 2, so both inherit urgency. The order 1, 3, 2, 5, 4 has largest delay 1.

## Understand The Problem

- `p[i]` is the crate that must be opened before crate `i`.
- Only the worst crate counts, not the total delay.
- If all are in time the answer is 0.

> **Note:** A lazy crate on top of an urgent one is urgent too.

## Coming Up With The Solution

### Example 1: an urgent crate under a lazy one

Crate A takes 2 minutes with buyer at 100, crate B under it takes 2 with buyer at 4, and crate C takes 5 with buyer at 7. Picking the earliest open buyer starts with C, and B ends at 9. Starting with A and B ends B at 4 and C at 9, which is 2 late instead of 5.

**Why this example?** It breaks the natural rule of taking the most urgent open crate.

### Brute force

Try every legal order. With 30000 crates the number of orders is unimaginably large.

### Optimal

If crate i must be done by `d[i]`, the crate on top must be done by `d[i] − t[i]`. So set `due[p] = min(due[p], due[i] − t[i])`, going from n down to 1 because every top has a smaller number. Now a top always has a smaller deadline than what is below, so sorting by `due` is a legal order. It is also best: swapping two neighbours that are in the wrong deadline order, and not stacked on each other, never makes the largest lateness worse.

## Writing The Solution

Read the input, call `worstDelay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stacked-crates-behind-stall-de-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: a heap of the open crates keyed by their own buyer time. It cannot see urgency hidden below.

**When a rule forces an order, let the deadline flow backwards through it.**
