## Problem

**Find the first d minutes during which at least k players are always free.**

```text
Input          Output
3 2 30 120 3   60
1 0 40
2 20 60
3 50 90
```

Busy counts of two at 20 to 40 and 50 to 60 break the day, and the first long enough stretch starts at 60.

## Understand The Problem

- A busy time includes minute `a` and not minute `e`.
- At least `k` free means at most `n − k` busy.
- The free players may be different at different minutes.

> **Note:** The stretch after the last busy time runs to T and counts too.

## Coming Up With The Solution

### Example 1: a stretch made of several pieces

With one player needed out of two, let one be busy 0 to 4 and the other 4 to 9. Somebody is free at every minute, so a drill of 8 minutes starts at 0, although the busy player changes at minute 4.

**Why this example?** It shows that a change point does not end a good stretch by itself.

### Brute force

The earliest start is 0 or the moment someone becomes free. Try each and count busy players at all points of the window. With 30000 busy times that is far more than a billion checks.

### Optimal

Turn each busy time into +1 at `a` and −1 at `e` and sort them. Between two neighbouring moments the busy count does not change. If it is above `n − k`, the good stretch must restart at the right end of that piece. Otherwise the stretch grows, and as soon as its length reaches `d`, return its start. Add T as a last moment so the evening is checked.

## Writing The Solution

Read the input, call `earliestSlot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:football-practice-slot-enough-run]]

The time complexity is O(b log b) and the extra space is O(b).

Common mistake: asking for one single piece of length d, while several good pieces in a row also work.

**Look only at the moments where the count changes, and carry the start of the good stretch.**
