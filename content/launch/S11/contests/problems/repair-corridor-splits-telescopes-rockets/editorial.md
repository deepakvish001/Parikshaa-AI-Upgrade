## Problem

**Find the largest number of telescope-rocket pairs that closing one corridor cuts, and how many corridors reach it.**

```text
Input    Output
6 7      4 1
TT.RR.
1 2
2 3
3 1
3 4
4 5
4 5
4 6
```

Halls 1, 2 and 3 form a ring, and halls 4 and 5 have two corridors. Only 3-4 and 4-6 split the museum. 3-4 cuts 2 × 2 pairs; 4-6 cuts off a plain hall.

## Understand The Problem

- Damage is about pairs, not about halls.
- A corridor on a ring can be walked around, so it does no damage.
- Parallel corridors protect each other.

> **Note:** When nothing does damage, every corridor ties at 0, and that includes ring corridors.

## Coming Up With The Solution

### Example 1: a path with a doubled corridor

Take halls T, R, R in a line with the corridor 2-3 doubled. Closing 1-2 cuts the one telescope from two rockets: damage 2. Closing either 2-3 corridor changes nothing. The answer is 2 and 1.

**Why this example?** The doubled corridor catches the walk that ignores the parent hall instead of the used corridor.

### Brute force

Closing each corridor and searching again costs m times (n + m), about 7·10^9 steps here.

### Optimal

Walk the museum depth first and note for each hall its entry time and the earliest time reachable from its subtree using one extra corridor. The corridor from p down to x splits the museum exactly when that time is later than the entry time of p. Count telescope and rocket halls in each subtree on the way back. With t and r below and T and R in all, the damage is t(R−r) + r(T−t). Keep the best and its count. If the best is 0, the count is m.

## Writing The Solution

Read the input, call `worstCorridor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-corridor-splits-telesco-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent hall instead of the corridor you came by.

**One depth-first walk gives every splitting corridor and what lies on each side.**
