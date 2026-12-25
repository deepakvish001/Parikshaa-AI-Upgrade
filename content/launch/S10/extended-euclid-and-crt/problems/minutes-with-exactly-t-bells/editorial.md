## Problem

**Count the minutes of the range with exactly `t` ringing bells.**

```text
Input      Output
1          6
2 1 1 12
2 0
3 0
```

The group of one bell gives 6 and 4 minutes, so `S_1 = 10`. The pair gives minutes 6 and 12, so `S_2 = 2`. With `t = 1` the answer is `10 − 2·2 = 6`.

## Understand The Problem

- Bell `i` rings at minutes with remainder `r_i` by `p_i`.
- The range includes both `L` and `R`.
- With `t = 0` you count the silent minutes.

> **Note:** A group of bells rings together in one remainder class, or never.

## Coming Up With The Solution

### Example 1: three bells and a shared factor

Take bells with remainder 0 by 2, 3 and 4 on minutes 1 to 12, and `t = 2`. The pairs give 2, 3 and 1 minutes, so `S_2 = 6`. All three ring at minute 12, so `S_3 = 1`. The answer is `6 − 3·1 = 3`: minutes 4, 6 and 8.

**Why this example?** The factor 3 removes the triple minute, which sits inside three pairs.

### Brute force

Check every minute. The range can have 10^18 of them.

### Optimal

Visit all groups depth first, merging one bell at a time, and stop a branch when it has no minute up to `R`. When the period passes `R`, only one minute is left, so just test the next bells on it. A minute with `c` ringing bells is counted `C(c, j)` times in `S_j`, and the alternating sum with `C(j, t)` leaves exactly the minutes with `c = t`. The sums can pass 64 bits, so keep them in 128 bits.

## Writing The Solution

Read the input, call `exactMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:minutes-with-exactly-t-bells-run]]

The time complexity is O(2^k · log) per case and the extra space is O(k).

Common mistake: using the product of the periods as the period of a group.

**Exactly t means: sum by group size, then subtract with binomial weights.**
