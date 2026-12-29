## Problem

**Print everything that can be printed, in order, and find the records that block the queue with few calls.**

```text
Input
1
{"size": 4, "queue": [[1000, "W-1"], [1001, "W-2"], [1002, "W-3"], [1003, "W-4"]], "bad": [1002], "busy": []}

Output
{"aside": [1002], "held": [], "printed": [1000, 1001, 1003]}
```

The refused batch is halved. The left half is fine. The right half is refused and halved again, and 1002 is found. That makes 5 calls.

## Understand The Problem

- "bad" speaks about the group, not about a record. Only a group of one tells you who it is.
- "busy" speaks about the press. Repeat the call and conclude nothing.
- Setting aside is not the end of the record. Somebody has to look at `aside` and mend it, and `held` tells how much waits for that.

> **Note:** The lamp said "sending", and that was true. Watch the age of the oldest record in a queue, not only whether the program runs.

## Coming Up With The Solution

### Example 1: a batch of 8 with one bad record in place 6

1 to 8 refused, 1 to 4 printed, 5 to 8 refused, 5 and 6 refused, 5 printed, 6 refused and set aside, 7 and 8 printed. Seven calls, and 1 + 2 * 3 = 7 are allowed. If 8 had been of the same order as 6, only 7 would have been sent at the end.

**Why this example?** It shows that the right part is asked for only after the left one is settled, and who may still go then.

### Brute force

Send a refused batch record by record. It works, but with 64 records and a second for each call one bad record costs a minute, and a family's paste mistake often comes in tens.

### Optimal

A function sends one group. It first takes out the records of stopped orders and ends if none is left. It repeats the call while the press is busy. A refused group of one is set aside and stops its order. A larger one is split, and the function calls itself for the left half and then for the right one. The left half first keeps the order of the queue.

## Writing The Solution

Read the input, call `empty_queue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + b log size) per case, for b records set aside; as many calls as the limit allows, or fewer and the extra space is O(n).

Common mistake: Taking out the stopped orders only when a new batch is cut. The next record of the same family usually stands right behind the bad one, in the same batch.

**One bad record may cost a few calls, never the whole queue.**
