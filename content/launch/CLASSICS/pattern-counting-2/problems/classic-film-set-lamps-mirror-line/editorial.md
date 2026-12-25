## Problem

**Is there a vertical line that reflects the set of lamp positions onto itself?**

```text
Input   Output
5       YES
1 2
7 2
3 5
5 5
4 0
```

The ends are `x = 1` and `x = 7`, so the line is `x = 4`. Each lamp has its partner at `8 - x` with the same `y`.

## Understand The Problem

- A reflection changes only `x`; the height `y` stays.
- The line may fall between two columns, such as `x = 2.5`.
- Repeated marks count once, because the question is about the set.

> **Note:** You never need the line itself. The sum `min x + max x` is enough, and it stays a whole number.

## Coming Up With The Solution

### Example 1: a line between two columns

Take `(2, 1)`, `(5, 1)`, `(3, 4)` and `(4, 4)`. The sum of the ends is 7, so the mirror of `x` is `7 - x`. It sends 2 to 5 and 3 to 4 at the same heights. The answer is YES.

**Why this example?** The line is at 3.5. Code that rounds it to a whole number would fail here.

### Brute force

Guess a line by pairing the first lamp with every lamp of the same height, then scan the list for every mirror. This is cubic in the worst case, impossible for 40000 lamps.

### Optimal

The leftmost lamp must land on the rightmost one, because reflection reverses the order of `x`. So only one line can work. Put all positions in a hash set. For each `(x, y)` look up `(min + max - x, y)`. Stop at the first miss. This is one pass to find the ends and one pass to check.

## Writing The Solution

Read the input, call `isMirrored`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-film-set-lamps-mirror-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using the average of all `x` values as the line. Repeated marks pull the average to one side.

**In a mirror, the two extremes pair up, so they fix the line.**
