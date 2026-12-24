## Problem

**Decide whether some of the packets weigh exactly `t` grams.**

```text
Input   Output
3 6     yes
2 5 4
```

The packets are 2, 5 and 4 grams and the target is 6. Taking 2 and 4 gives 6, so the answer is `yes`.

## Understand The Problem

- A packet is taken whole or not at all.
- Each packet is used at most once, even if two packets have the same weight.
- The answer is only `yes` or `no`; you do not print the packets.

> **Note:** The weights are small whole numbers and `t` is at most 10^4. This lets you keep one box for every total.

## Coming Up With The Solution

### Example 1: three packets and a target of 9

Take packets 4, 3 and 5 with `t = 9`. At the start only total 0 is possible. After 4, the totals are 0 and 4. After 3, they are 0, 3, 4 and 7. After 5, we also get 5, 8 and 9. Total 9 is there, from 4 and 5.

**Why this example?** The table shows which totals can be made without guessing which packet to take first.

### Brute force

Try take and leave for every packet. With 100 packets this is 2^100 choices, which no computer can finish.

### Optimal

Many choices give the same total, so remember totals and not choices. Start with `can[0]` true. For a packet of `x` grams, every total `s` becomes possible if `s - x` was possible before this packet. Walk `s` from `t` down to `x`, so that `can[s - x]` still holds the old value. The answer is `can[t]`. This is at most 100 × 10^4 = 10^6 steps.

## Writing The Solution

Read the input, call `canSow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seed-packets-exact-sowing-weig-run]]

The time complexity is O(n · t) and the extra space is O(t).

Common mistake: walking the totals from small to large. Then one packet is used many times.

**Remember which totals are possible, and update them from large to small.**
