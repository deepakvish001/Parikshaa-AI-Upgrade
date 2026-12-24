## Problem

**Count how many lamps light up in each second and how many rooms stay dark.**

```text
Input   Output
8 6 2   2 3 1 1
1 5     1
1 2
1 3
5 4
2 6
4 3
6 7
```

Two lamps start. Their neighbours 2, 3 and 4 light at second 1, room 6 at second 2 and room 7 at second 3. Room 8 stays dark.

## Understand The Problem

- All chosen rooms light at the same moment, second 0.
- A room lights once, even if several neighbours are lit.
- Rooms with no way to a chosen room are dark forever.

> **Note:** The count of second 0 is just `k`. The list stops at the last second that lights something.

## Coming Up With The Solution

### Example 1: a ring of rooms

Take 4 rooms in a ring and switch on room 1. Rooms 2 and 4 light at second 1. Room 3 has two lit neighbours, but it lights once, at second 2. The counts are 1 2 1.

**Why this example?** The ring gives one room two neighbours that both try to light it.

### Brute force

For each second, look at all passages and light the dark ends. A long line needs 50000 seconds, each over 60000 passages.

### Optimal

Put every chosen room in the queue and mark it. Process the queue one level at a time: the size of the level is the answer for that second. Mark a room the moment you add it, so no room enters twice. At the end, rooms never marked are dark.

## Writing The Solution

Read the input, call `lampsPerSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-lamps-how-many-each-sec-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: marking a room only when you take it out of the queue. Then two neighbours can add it twice and the counts grow.

**Many sources are just a bigger first level.**
