## Problem

**Choose days with the largest total, where the length of a streak decides how long the rest after it is.**

```text
Input       Output
5           22
6 7 3 2 9
```

Days 1 and 2 pay 13 and then need two refused days, 3 and 4. Day 5 adds 9, so the total is 22.

## Understand The Problem

- `pay[i]` is earned only if day `i` is accepted.
- A streak of 3 days is never allowed.
- The rest is 1 day after a single day and 2 days after a pair.

> **Note:** Offers can pay 0, and the total can be far larger than 32 bits, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: a pair against two singles

Take offers 10, 10, 1, 10. The pair on days 1 and 2 gives 20, but then days 3 and 4 must be refused. Days 1 and 2 cannot be joined with day 4. Days 2 and 4 are single days with one rest between them and give 20 too. Days 1 and 4 also give 20. So the answer is 20.

**Why this example?** It shows that the longer streak has a price, because day 4 is lost after a pair.

### Brute force

Try every set of accepted days and check the rules. There are 2 to the power n sets, so only very short inputs finish.

### Optimal

The future cares only about what you are doing at the end of today. There are four cases: free to accept tomorrow, on the first day of a streak, on the second day of a streak, or on the first rest after a pair. A first day comes only from free. A second day comes only from a first day. The first rest comes only from a second day. Free comes from free, from a first day that was followed by rest, or from the first rest. Keep the best money for each case and update all four from the old values.

## Writing The Solution

Read the input, call `bestEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mehendi-artist-booking-rest-da-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: Updating the four numbers one after another, so that a new value feeds another one on the same day. Or treating one rest as enough after a pair.

**When a rule depends on the recent past, make that past the state.**
