## Problem

**Find the `m`-th smallest key whose XOR log has at most `k` falls.**

```text
Input   Output
3 0 7   28
4 1 3
```

For `4 1 3` with no fall allowed, bit 2 must be on and bit 1 off, and the seventh such number is 28.

## Understand The Problem

- XOR with `x` flips the same bits of every signal.
- Two entries compare by their highest differing bit, which `x` does not move.
- Equal signals stay equal and never fall.

> **Note:** There are a billion keys, but only 30 bits, and they do not interact.

## Coming Up With The Solution

### Example 1: one pair, one bit

Signals 6 and 3 are 110 and 011, and they differ first at bit 2. With bit 2 of the key off, 6 comes before 3 and this is a fall. With it on, they become 2 and 7, with no fall. The other key bits change nothing.

**Why this example?** It shows that each pair asks a question about one key bit only.

### Brute force

Try keys in order and count the falls of each. With a billion keys and 100000 ships this is hopeless.

### Optimal

For each pair find its highest differing bit `h`. It adds a fall to `cost[h][0]` if the first signal is larger, else to `cost[h][1]`. The falls of a key are the sum of one cost per bit. The costs add up to at most `n - 1`, so build a table of how many choices of the lowest `h` bits use at most `s` falls. Then fix bits from 29 down. If the keys with a 0 here are at least `m`, take 0; otherwise subtract them from `m` and take 1, paying its cost from the budget.

## Writing The Solution

Read the input, call `mthKey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mth-harbour-code-key-run]]

The time complexity is O(n + 30 · k) and the extra space is O(30 · k).

Common mistake: taking the cheaper value of each bit separately, which forgets keys that spend the budget elsewhere.

**When costs split by bit, count completions and walk down to the m-th.**
