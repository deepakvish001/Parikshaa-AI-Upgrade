## Problem

**Find the fewest boat boardings from island 1 to island n.**

```text
Input     Output
6 4       4
2 5 6
3 1 2 3
3 5 3 4
2 4 5
```

The second line takes you from 1 to 3. The third takes you only forward from 3, to 4. Line four goes from 4 to 5, and line one from 5 to 6.

## Understand The Problem

- A boat moves only forward in its list.
- One boarding may cover many islands.
- You may board the same line again at another island.

> **Note:** A line that you already used can still have new islands: the ones before your first boarding place.

## Coming Up With The Solution

### Example 1: one line met twice

Take a line 7, 8, 9, 10. You reach island 9 first and board there: island 10 is new. Later you reach island 7 and board the same line: now 8 is new, and 9 onwards need no second look.

**Why this example?** Marking the whole line as used would lose island 8.

### Brute force

In each round, board every line from every reached island and add all later ones. One long line of 60000 islands makes this far too slow.

### Optimal

Search islands with a queue, so fewer boardings come first. For every line keep a limit: positions from there on are already handled. Boarding at position p scans p + 1 up to the limit, then lowers the limit to p. Each position is scanned at most once.

## Writing The Solution

Read the input, call `fewestBoats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-boat-lines-fewest-boar-run]]

The time complexity is O(n + total length) and the extra space is O(n + total length).

Common mistake: treating a line as two-way, or never boarding it a second time.

**Remember how much of a list is done, not only whether you touched it.**
