## Problem

**Find the earliest minute at which all files of both kinds can be finished on time.**

```text
Input   Output
2 1 2   8
2 4
3 20
1 9
```

Keeping the two home files together needs one change-over, so everything ends at minute 8.

## Understand The Problem

- A file is on time if it ends at minute `d` or before.
- A change-over is paid only when the kind changes, never before the first file.
- The answer is `-1` when no order works.

> **Note:** The work minutes are the same in every order. Only the change-overs and the deadlines differ.

## Coming Up With The Solution

### Example 1: an urgent file of the other kind

Take `s = 1`, home files `(2,2)` and `(2,9)`, and a vehicle file `(1,4)`. The first home file ends at 2. Then the vehicle file ends at 4, after one change-over. Then the last home file ends at 7. Doing both home files first would end the vehicle file at 6, which is late. So the answer is 7.

**Why this example?** Here going back and forth is forced, so grouping each kind is not enough.

### Brute force

Try all orders of the files. With 20 files there are more than a billion billion of them.

### Optimal

Take two files of one kind where the later deadline comes first. Move that file to just after the other one. It now ends where the other ended, which is before both deadlines, everything between moves earlier, and no change-over is added. So each kind goes by deadline. Now run a table over `i` home files and `j` vehicle files done, with the last kind. A smaller finishing time is never worse, so one number per state is enough.

## Writing The Solution

Read the input, call `earliestClose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-kinds-of-loan-files-switch-run]]

The time complexity is O(n · m) and the extra space is O(m) rows of the table.

Common mistake: putting all files of both kinds into one deadline queue. That order is right only when changing over is free.

**An exchange argument fixes the order inside a group, and a small table decides how the groups mix.**
