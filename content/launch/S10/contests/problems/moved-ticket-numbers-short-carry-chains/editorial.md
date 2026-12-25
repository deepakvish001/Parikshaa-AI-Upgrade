## Problem

**Count the `x` from `l` to `r` for which adding `k` column by column never carries in more than `c` neighbouring columns.**

```text
Input         Output
100 119 5 0   10
```

With `c = 0` the last digit must be at most 4, which leaves 10 of the 20 tickets.

## Understand The Problem

- The answer is `f(r) - f(l - 1)`, where `f(N)` counts from `0` to `N`.
- The run of carries resets at a column that does not carry.
- Columns go on as far as the longer of `N` and `k`.

> **Note:** The answer can be near `10^18`, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: a carry that travels

Take `k = 1` and `c = 1`, tickets 98 to 101. 98 gives 99 with no carry. 99 gives 100 with two carries in a row, so it is unsafe. 100 and 101 have no carry. The answer is 3.

**Why this example?** One ticket fails only because the carry keeps going.

### Brute force

Add `k` to every ticket. The range can hold `10^18` tickets.

### Optimal

Build `x` from the last digit, since that is the way carries travel. The state is the run of carries so far and one bit: are the digits built at most the same digits of `N`? A run above zero means a carry comes in. For each new digit `d`, the run grows if the column sum is at least 10 and becomes 0 otherwise; drop it if it passes `c`. The new bit is true if `d` is below `N`'s digit, or equal and the old bit was true. At the end add the states with a true bit.

## Writing The Solution

Read the input, call `safeTickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:moved-ticket-numbers-short-car-run]]

The time complexity is O(19 · c · 10) and the extra space is O(c).

Common mistake: stopping at the length of the ticket while the offset is longer.

**When the rule follows the carry, walk the digits from right to left.**
