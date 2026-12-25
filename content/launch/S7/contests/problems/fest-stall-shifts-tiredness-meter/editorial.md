## Problem

**Choose work or rest in each slot so that the meter never passes k and the pay is largest.**

```text
Input         Output
5 2           25
3 4 10 12 2
```

With k = 2 you can never work three slots in a row. The best plan rests in the second slot and takes 10 and 12.

## Understand The Problem

- Work adds 1 to the meter, rest takes away 2 but stops at 0.
- The limit holds after every slot, and the end value does not matter.
- Pays are large, so totals need 64 bits.

> **Note:** The meter can never be higher than the number of slots, so k can be cut to n.

## Coming Up With The Solution

### Example 1: a short night

Take k = 1 and pays 6, 9, 5. After slot 1: meter 0 has 0, meter 1 has 6. After slot 2: a rest from either gives meter 0 the value 6, and work from meter 0 gives meter 1 the value 9. After slot 3: meter 0 has 9, meter 1 has 6 + 5 = 11. The answer is 11.

**Why this example?** The greedy choice of 9 would give only 9, while 6 and 5 together give 11.

### Brute force

Try work or rest in every slot. That is 2^n plans, impossible for 2000 slots.

### Optimal

Two different pasts with the same meter value have the same future, so only the larger money matters. Keep `best[t]` for every meter value t. In each slot, resting moves `best[t]` to `max(0, t-2)` and working moves it to `t+1` with the pay added, if `t < k`. The answer is the largest entry at the end. This is about 4 million steps.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-stall-shifts-tiredness-me-run]]

The time complexity is O(n · min(n, k)) and the extra space is O(min(n, k)).

Common mistake: taking the richest slots first, or losing the states with meter 1 when resting.

**Store only what decides the future, and keep the best value for it.**
