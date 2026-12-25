## Problem

**For each evening, find the XOR of the stall numbers from `l` to `r` taken in jumps of `2^s`.**

```text
Input    Output
4        3
3 11 1   4
4 4 3    0
0 14 2   29
5 21 3
```

In the first evening the numbers are 3, 5, 7, 9, 11. Their lowest bit is 1 in all five, so it survives. The high parts 1, 2, 3, 4, 5 have XOR 1, which shifted back gives 2, and 2 plus the low bit is 3.

## Understand The Problem

- The jump is always a power of two.
- `r` itself is chosen only if a jump lands on it.
- There is always at least one stall, `l`.

> **Note:** The limits reach `10^18`, so the answer needs 64-bit integers.

## Coming Up With The Solution

### Example 1: jumps of 4

Take `l = 6`, `r = 15`, `s = 2`. The stalls are 6, 10, 14. In binary their last two bits are `10` every time. There are 3 of them, so `10` stays. The high parts are 1, 2, 3, whose XOR is 0. The code is 2.

**Why this example?** It shows both halves at once: the shared low bits and the consecutive high parts.

### Brute force

Visit every chosen stall and XOR it. With jump 1 and `r = 10^18` that is 10^18 steps for a single evening.

### Optimal

All chosen numbers share the lowest `s` bits of `l`. XOR of an odd number of copies keeps them, an even number removes them. Above those bits the values are `h, h + 1, ...` with `h = l >> s` and `count = ((r - l) >> s) + 1`. The XOR of `0..m` is `m, 1, m+1, 0` for `m` mod 4 equal to 0, 1, 2, 3. So the high part is the prefix at `h + count - 1` XOR the prefix at `h - 1`.

## Writing The Solution

Read the input, call `luckyCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-stall-lucky-code-jumps-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `r >> s` as the last high part. It is one too big when the low bits of `r` are smaller than those of `l`.

**When every term shares some low bits, split the number there.**
