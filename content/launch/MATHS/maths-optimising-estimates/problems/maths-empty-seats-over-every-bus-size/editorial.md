## Problem

**Add the empty seats over every bus size from `a` to `b`.**

```text
Input     Output
10 1 12   27
```

For 10 pupils the sizes 1 to 12 leave 0, 0, 2, 2, 0, 2, 4, 6, 8, 0, 1 and 2 seats empty. Together that is 27.

## Understand The Problem

- For size `k` the school hires `ceil(n/k)` buses.
- The empty seats are `ceil(n/k) · k − n`, a number from 0 to `k − 1`.
- A size larger than `n` needs one bus and leaves `k − n` seats empty.

> **Note:** The range can hold a billion sizes, so one step per size is too slow. The total is below 10^18 and fits in a 64-bit integer.

## Coming Up With The Solution

### Example 1: a block in the middle

Take 20 pupils and look at sizes 7, 8 and 9. Each needs 3 buses. The empty seats are 1, 4 and 7. They rise by 3, the number of buses. The sum is (1 + 7) · 3 / 2 = 12.

**Why this example?** It shows the whole idea: inside a block the values are a straight line, so only the two ends matter.

### Brute force

Try every size from `a` to `b`, count the buses and add the empty seats. With `b` near 10^9 this needs a billion steps.

### Optimal

Let `m = n − 1`. Then `ceil(n/k)` is `m // k + 1`. If `q = m // k` is above 0, the same `q` holds up to size `m // q`; if `q` is 0, it holds up to `b`. Cut the end at `b`. In the block the first value is `(q+1)·k − n` and the last is `(q+1)·end − n`. Add (first + last) · count / 2 and jump to `end + 1`. Sizes up to `sqrt(n)` make at most `sqrt(n)` blocks, and larger sizes have a quotient below `sqrt(n)`, so there are about `2·sqrt(n)` blocks.

## Writing The Solution

Read the input, call `emptySeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-empty-seats-over-every-b-run]]

The time complexity is O(sqrt(n)) and the extra space is O(1).

Common mistake: taking `n // k + 1` buses, or letting the last block run past `b`.

**When a quotient repeats, work by blocks of equal quotient, not by single numbers.**
