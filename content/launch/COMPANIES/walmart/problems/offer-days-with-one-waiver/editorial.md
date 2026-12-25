## Problem

**Choose at most k offer days for the largest gain, breaking the refill rule at most once.**

```text
Input     Output
4 2       14
5 9 4 3
2 1 1 0
```

Days 1 and 2 give 14. They are too close by the rule, so the single waiver is spent on them.

## Understand The Problem

- `gain[i]` is what an offer on day `i` earns.
- `rest[i]` closes the next `rest[i]` days for the following offer.
- The waiver joins one neighbouring pair only, and it may stay unused.

> **Note:** Only the previous offer matters for the next one, so a day can be described by what is still allowed.

## Coming Up With The Solution

### Example 1: a big day that traps

Take gains 8 10 8 1 8, rests 0 3 0 0 0 and `k = 3`. Taking day 2 first blocks days 3 to 5. Days 1, 3 and 5 give 24 with no waiver. With the waiver, days 1, 2 and 3 give 26: day 2 to day 3 is the one broken pair.

**Why this example?** The largest gain is useful here only because of the waiver, so simple picking by size cannot be trusted.

### Brute force

Try every set of days. That grows like 2 to the power n, hopeless for 2000 days.

### Optimal

Let the value of (day, offers left, waiver unused) be the best total from that day on. Skip the day, or make the offer. After an offer jump to day `i + rest[i] + 1`, keeping the waiver as it is. If the waiver is unused you may instead go to day `i + 1` with the waiver spent. Offers left only goes down by one, so keep one layer at a time. That is about 800000 states.

## Writing The Solution

Read the input, call `bestOffers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:offer-days-with-one-waiver-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: Keeping the waiver after using it, which breaks every refill rule for free.

**A one-time exception is one extra yes or no in the state.**
