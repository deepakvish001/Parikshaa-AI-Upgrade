## Problem

**Find the fewest pins to turn over so that no k neighbouring pins on the circle are equal.**

```text
Input       Output
9 3         2
UUDDDUDUU
```

The circle has a block of 4 U pins, which runs over the end of the string, and a block of 3 D pins. All other blocks have 1 pin. With k = 3 the two long blocks need one tap each.

## Understand The Problem

- The pins form a circle, so the last and the first pin are neighbours.
- A tap changes one pin from U to D or back.
- The answer is -1 only when the circle cannot be made safe at all.

> **Note:** With k = 2 the pins must alternate all the way round, so an odd circle has no answer.

## Coming Up With The Solution

### Example 1: a block that hides at the two ends

Take k = 3 and the pins UUDDUU. Read as a row it has three blocks of 2, so nothing seems wrong. On the circle the last two U pins join the first two, a block of 4, and one tap is needed.

**Why this example?** The mistake of reading a row is invisible inside the string and only appears across its two ends.

### Brute force

Try every set of pins to tap, smallest sets first, and check the circle. With n = 200000 the number of sets is astronomically large.

### Optimal

A block of L equal pins holds L // k groups of k pins that do not overlap, so it needs that many taps. For k at least 3 that many are enough: tap inside the block, one before its end if the end is reached, and no new block of k appears. A circle of equal pins has no ends, and there one tap covers at most k of the n windows, so it needs n / k rounded up. For k = 2 compare with both alternating circles.

## Writing The Solution

Read the input, call `fewestTaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pins-on-a-round-lock-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using L // k for k = 2, where a tap often makes a new equal pair.

**First find a lower bound from groups that do not overlap, then check each case where it can be reached.**
