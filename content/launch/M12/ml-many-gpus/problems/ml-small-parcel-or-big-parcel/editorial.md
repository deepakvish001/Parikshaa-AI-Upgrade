## Problem

**Find how long each way takes for every size, and the size where the quicker way changes.**

```text
Input                 Output
1                     7.000000 7.125000
4 2 1.00 2.00 0.500   28.000000 15.000000
1.00 8.00             1.066667
```

Four sheds need 2 rounds up and 2 down, so 4 starts and 4 whole tables, with 2 additions. The circle needs 6 starts but moves only 6 quarters.

## Understand The Problem

- An odd shed waits, so 5 sheds go 5, 3, 2, 1: three rounds.
- Adding is paid only while the sum is built, not while it is handed out.
- For 2 and 3 sheds both ways start equally many belts, so the switch size is 0.

> **Note:** Real clusters switch in the same manner: short messages go by a tree, long ones round a ring.

## Coming Up With The Solution

### Example 1: eight sheds, free adding

Take a = 1, B = 1, c = 0. Knock-out: 6 rounds, 6 + 6S. Circle: 14 rounds with pieces of S/8, 14 + 1.75S. They meet when 4.25S = 8, at about 1.882 MB.

**Why this example?** The circle starts 8 belts more, and each MB pays back 4.25 ms of that.

### Brute force

Play every round for every size. With 10,000 sheds the circle has about 20,000 rounds, and 30,000 sizes make 600 million steps.

### Optimal

All rounds of one kind cost the same, so only their number matters. Let $R$ be the smallest number with $2^R \ge k$. The knock-out way takes $2R(a + S/B) + RcS$. The circle takes $2(k-1)(a + S/(kB)) + (k-1)cS/k$. Both are straight lines in `S`. The switch size is the gap at `S = 0` divided by the gap in slope. For `k ≥ 2` the knock-out line is always the steeper one, so the division is safe.

## Writing The Solution

Read the input, call `belt_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Rounding the logarithm down. It is right for 4, 8 and 16 sheds and wrong for all numbers between them.

**Count starts and MB apart; small tables care about the first, large ones about the second.**
