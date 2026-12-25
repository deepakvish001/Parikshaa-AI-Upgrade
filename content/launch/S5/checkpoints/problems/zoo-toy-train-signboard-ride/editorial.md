## Problem

**Total the stars of at most k visits when every enclosure points to the next one.**

```text
Input       Output
5 1 10      23
2 3 4 2 0
5 1 2 3 9
```

The train visits 1, 2, 3, 4 and then the signboard sends it to 2 again. After enclosure 1, the loop 2, 3, 4 gives 1 + 2 + 3 stars each time. Nine more visits are three loops, so the total is 5 + 18 = 23.

## Understand The Problem

- Visiting an enclosure again gives its stars again.
- `k` counts visits, and the start is visit number one.
- The ride may end at the exit before the ticket is used up.

> **Note:** The total can be about 10^15, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a short tail and a loop of two

Take signboards 2, 3, 2 with stars 4, 1, 5, start 1 and `k = 6`. The visits are 1, 2, 3, 2, 3, 2. Enclosure 1 gives 4. Five visits remain: two loops of 6 and then enclosure 2 with 1. The total is 17.

**Why this example?** The start is outside the loop and the last loop is unfinished, so both details are needed.

### Brute force

Move the train one stop at a time. With `k` near 10^12 this is a trillion moves and takes hours.

### Optimal

There are only `n` enclosures, so within `n` visits the train either leaves or repeats one. Keep the running total after each new visit. At a repeat, the part from its first visit is the loop. Divide the remaining visits by the loop size and add the leftover.

## Writing The Solution

Read the input, call `rideStars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-toy-train-signboard-ride-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: repeating the whole path from the start. The tail before the loop happens only once.

**A long walk over next pointers is a tail plus a loop, so count loops by division.**
