## Problem

**Give each person's finish time when groups leave as soon as they are full or the front person has waited `w`.**

```text
Input             Output
1                 19 19 33 33 33 52
6 3 10 5 2
0 4 20 21 22 35
```

Group 1 leaves when the wait of 10 is over, group 2 because it is full at 22, and the last person must wait until 45.

## Understand The Problem

- The wait is counted from the arrival, not from when the clerk is free.
- The size is fixed only at the moment of leaving.
- Everybody in a group finishes at the same time.

> **Note:** A bigger `w` fills the groups better and lowers the work for each person, but on a quiet day everybody simply waits longer.

## Coming Up With The Solution

### Example 1: a clerk who is busy

Take `b` = 3, `w` = 4, `a` = 10, `c` = 1 and arrivals 0, 6, 8, 13. The first leaves at 4 and is done at 15. The second is ready at 10, but the clerk is busy. At 15 all three are there and leave together: done at 15 + 10 + 3 = 28.

**Why this example?** The group was ready at 10 with two people and left at 15 with three.

### Brute force

Let a clock tick and check the rule each millisecond. With times up to 10^9 it never ends.

### Optimal

Nothing changes between groups, so jump. The front person gives `arrival + w`, and person number `b` gives the moment the group is full; ready is the smaller. Leave at the larger of ready and free. A binary search counts who has arrived by then; cut at `b`. Each round removes at least one person.

## Writing The Solution

Read the input, call `finish_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Counting the people at the ready moment. When the clerk is late, more of them could come along.

**Ready is a minimum, leaving is a maximum.**
