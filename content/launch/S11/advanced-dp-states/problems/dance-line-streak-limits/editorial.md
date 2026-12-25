## Problem

**Count the orders of `n` different heights with at most `a` rises and at most `b` falls in a row.**

```text
Input   Output
5 1 1   32
```

With `a = b = 1` two rises or two falls can never be next to each other, so the line zigzags. There are 16 such lines of 5 dancers that start with a rise and 16 that start with a fall.

## Understand The Problem

- A rise or a fall is a step between neighbours, so a slope with `a` rises holds `a + 1` dancers.
- The two limits are separate: one is only for rises, the other only for falls.
- Only the order of heights matters, never the actual numbers.

> **Note:** Choosing dancers one by one with real heights needs the set of used heights, which is exponential. Ranks among the dancers already placed avoid it.

## Coming Up With The Solution

### Example 1: three dancers, rises limited to 1

Take `n = 3`, `a = 1`, `b = 2`. Of the 6 orders only the line short, middle, tall has two rises in a row. So the answer is 5. In the table, that line would need a streak of 2 rises, and no such row exists.

**Why this example?** One limit bites and the other does not, so swapping them gives a different picture.

### Brute force

Try all `n!` orders and check the streaks while walking along. It is fine for 8 dancers and hopeless for 1200.

### Optimal

Add dancers at the right end. After `i` dancers, keep the rank `r` of the last one among those `i`, the direction of the last step and the streak length. A new dancer takes a rank `s` from 0 to `i`; older dancers with rank `s` or more move up by one. It is a rise when `r < s` and a fall otherwise. A rise after a fall starts a streak of 1 and sums all rows of falls with `r < s`; a rise after a rise moves streak `k - 1` to `k`. Falls mirror this with `r >= s`. Every new row is one running sum, so each length costs `O(i · (a + b))`.

## Writing The Solution

Read the input, call `countLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dance-line-streak-limits-run]]

The time complexity is O(n² · (a + b)) and the extra space is O(n · (a + b)).

Common mistake: Keeping one streak counter without its direction, or adding the old ranks again for every new rank, which makes the work cubic.

**When only the order matters, keep the relative rank of the last element and let prefix sums do the insertions.**
