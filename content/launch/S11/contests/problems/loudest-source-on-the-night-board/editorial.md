## Problem

**Report which source leads at every minute from 0 to T.**

```text
Input   Output
3 10    3
10 0    1 0
4 2     2 4
0 3     3 5
```

The board starts with source 1, which does not grow. Sources 2 and 3 grow faster and take over at minutes 4 and 5.

## Understand The Problem

- Each level is a straight line in `t`.
- Once a faster-growing source beats a slower one, it stays ahead.
- Equal levels go to the smaller number, so the first winning minute depends on the two numbers.

> **Note:** A source may be highest only between two whole minutes. It must not appear.

## Coming Up With The Solution

### Example 1: a source squeezed out

Take levels 8, 6 + t and 3t. Source 2 first beats source 1 at minute 3, with 9. Source 3 ties source 2 at minute 3 with 9, but has the larger number. It first beats source 2 at minute 4. So the entries start at 0, 3 and 4.

**Why this example?** The tie at minute 3 decides the entry, and it shows why ties need care.

### Brute force

Compare all sources at every minute. With a billion minutes and 40000 sources this never ends.

### Optimal

Sources appear in order of growth, so sort by `m`, and among equal `m` keep only the highest start, smallest number. Push them on a stack with their first minute. For a new source `i` and top `j`, it wins when `(m[i] - m[j])·t` reaches `b[j] - b[i]`, plus 1 if `i` is larger than `j`. Divide and round up. If that minute is not after the top's start, the top is never shown: pop it and try again. Push `i` only if its minute is at most `T`.

## Writing The Solution

Read the input, call `nightBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loudest-source-on-the-night-bo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping hull lines that lead only between whole minutes, or comparing crossings with floating point.

**On whole times, compare first winning times, not crossing points.**
