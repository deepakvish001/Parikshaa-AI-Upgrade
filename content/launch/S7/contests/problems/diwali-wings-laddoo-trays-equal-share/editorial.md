## Problem

**Pick one tray from each wing so that the total divides evenly by k and is as small as possible.**

```text
Input   Output
3 7     14
3 4
6 9
2 8
```

All small trays give 11, which does not divide by 7. Giving only the second wing its big tray makes 3 + 9 + 2 = 14, the smallest total that works.

## Understand The Problem

- Every wing brings exactly one tray, never zero and never two.
- Only totals that `k` divides are allowed.
- The answer is `-1` when no choice works, and totals can pass 32 bits.

> **Note:** Fixing the remainder of the all-small total by changing one wing is not enough.

## Coming Up With The Solution

### Example 1: two wings that both switch

Let k be 3 and two wings each offer 1 or 2. The totals are 2, 3 and 4. Only 3 divides by 3, so exactly one wing takes the big tray. With k equal to 4, only 4 works, so both wings switch.

**Why this example?** It shows that the number of wings to change depends on the remainders, not on a fixed rule.

### Brute force

Try both trays for every wing and check each total. With 1000 wings that is 2^1000 choices.

### Optimal

Whether a total divides by `k` depends only on its remainder. Among all choices for the first few wings that have the same remainder, the smallest total is always the best to keep, because the later wings add the same amounts to each of them. So keep one number for each remainder. For a new wing, start an empty row, and for every reachable remainder add the small tray and also the big tray. The answer is the value at remainder 0 after the last wing.

## Writing The Solution

Read the input, call `fewestLaddoos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diwali-wings-laddoo-trays-equa-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: updating the old row in place, which lets one wing bring two trays.

**When only divisibility matters, the remainder is the whole state.**
