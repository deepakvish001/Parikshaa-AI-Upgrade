## Problem

**Find the fewest switch toggles after which `a OR b` is equal to `c`.**

```text
Input     Output
1         2
12 2 13
```

Reading from the lowest bit, the first lamp needs one switch turned on and the second lamp needs the one switch of board B turned off. The other two lamps are already right.

## Understand The Problem

- Bit `k` of `a` and of `b` are the two switches of lamp `k`.
- Bit `k` of `c` says whether lamp `k` must glow.
- One move changes exactly one bit of `a` or of `b`.

> **Note:** A move never touches two lamps, so no choice in one place changes the cost of another.

## Coming Up With The Solution

### Example 1: a lamp with both switches on

Take `a = 5`, `b = 1`, `c = 6`. Place 0: both switches are on and the lamp must be dark, so 2 moves. Place 1: both are off and the lamp must glow, so 1 move. Place 2: board A already lights it, so 0 moves. The total is 3.

**Why this example?** It has the case that costs 2, which is the one people forget.

### Brute force

Each place has only four settings of its two switches. Try all four, keep those that show the right lamp, and take the one with the fewest changes. It is already fast, but it does work that a simple rule can skip.

### Optimal

Look at one place. If the target bit is 1, one switch being on is enough, so you pay 1 only when both are off. If the target bit is 0, both switches must be off, so you pay one move for each switch that is on. Add this over all places. Keep looping while any of `a`, `b` or `c` still has bits.

## Writing The Solution

Read the input, call `minFlips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-switch-boards-one-run]]

The time complexity is O(number of bits) a case and the extra space is O(1).

Common mistake: counting the places where `a OR b` differs from `c`. A dark lamp with both switches on needs 2 moves, not 1.

**When bits do not affect each other, solve one bit and add.**
