## Problem

**For every call, name the first dead-end village served after `x`, or -1.**

```text
Input       Output
5           4 4 -1
5 9 2 7 4
3
9 7 2
```

The order is 7 9 4 5 2 and the dead ends are 7, 4 and 2. After 9 and after 7 the next one is 4. After 2 there is none.

## Understand The Problem

- The tree numbers are all different.
- The order is left path, village, right path.
- `x` itself is never its own answer.

> **Note:** The tree does not change between calls, so all answers can be made once.

## Coming Up With The Solution

### Example 1: three villages on a bend

Take `6 -1 9 8`. The order is 6, 8, 9, and only 8 is a dead end. After 6 comes 8. After 8 there is no dead end, and none after 9 either.

**Why this example?** A village that is served after the last dead end gets -1, even though it is not last in every tree.

### Brute force

Walk all the paths for each call and look ahead for a dead end. With 50000 villages and 50000 calls this is billions of steps, far too slow.

### Optimal

Walk the order once with your own stack. Keep a list of served villages that still wait. When a dead end is served, it is the answer for everyone on the list, so note it and empty the list. Then add the current village to the list. Each village enters and leaves once, and each call is one lookup.

## Writing The Solution

Read the input, call `nextDeadEnds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:next-dead-end-village-on-the-r-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: adding a dead end to the list before clearing it, which makes it its own answer.

**Let the villages wait, and answer them together.**
