## Problem

**Choose tournaments for the largest total fee, where each played one forces a rest of its own length.**

```text
Input         Output
4             150
50 80 60 40
1 2 0 3
```

Playing 1, 3 and 4 gives 50 + 60 + 40. Tournament 2 pays more than any of them, but playing it blocks both 3 and 4.

## Understand The Problem

- `rest[i]` counts tournaments, not days.
- A rest matters only if she plays that tournament.
- The total can pass the range of a 32-bit integer.

> **Note:** A rest may run past the season; then nothing more is played.

## Coming Up With The Solution

### Example 1: a big fee that is not worth it

Take fees 4, 9, 6 with rests 0, 1, 0. From the end: the best from tournament 3 is 6. From tournament 2, playing gives 9 and nothing after, skipping gives 6, so it is 9. From tournament 1, playing gives 4 + 9 = 13. The answer is 13.

**Why this example?** It shows both choices being compared at each step, with a rest that jumps past the end.

### Brute force

For each tournament, look at all earlier ones whose rest is over and add to the best of them. That is about 5 billion checks for 100000 tournaments.

### Optimal

At tournament `i` she either skips it, leaving the season from `i + 1`, or plays it, leaving the season from `i + 1 + rest[i]`. Both are smaller versions of the same question. So fill an array from the back; each entry is one comparison. Cap the jump at `n`.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badminton-player-rest-after-ma-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the largest fee first. A large fee with a long rest can cost two medium ones.

**When each choice only jumps forward, solve the suffixes from the back.**
