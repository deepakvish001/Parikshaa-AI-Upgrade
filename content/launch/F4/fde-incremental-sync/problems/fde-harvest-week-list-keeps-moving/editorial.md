## Problem

**Send all changes of the finished seconds from a list that moves under your hands, and stop.**

```text
Input
1
{"limit": 2, "takes": 300, "changes": [{"at": 1200, "lot": "P1", "bags": 40}, {"at": 2500, "lot": "P3", "bags": 15}, {"at": 3700, "lot": "P2", "bags": 60}, {"at": 9100, "lot": "P1", "bags": 10}], "runs": [5000, 20000]}

Output
{"portal": {"P1": 10, "P2": 60, "P3": 15}, "runs": [[[1, "P1", 40], [2, "P3", 15], [3, "P2", 60]], [[9, "P1", 10]]]}
```

`start` is 5. The first page ends at position (2, P3), and the second brings P2 of second 3. Nothing is left, so the mark is [3, "P2"].

## Understand The Problem

- A lot that moves away before you reach it is not lost: its new row is later than your mark.
- The second in which the run starts is still open, so its rows wait.

> **Note:** Moving rows are also why pages by row count skip lots: when one row leaves the front, all others slide one place.

## Coming Up With The Solution

### Example 1: pages of 2, start at second 50

The page brings (48, P7) and (50, P2). Only P7 is sent, and the mark becomes [48, "P7"]. At 50.9 P1 changes too. The next run begins after (48, P7) and finds P1 and P2 together.

**Why this example?** With [50, "P2"] as the mark, P1 would stand before it and be lost.

### Brute force

Rebuild the table for the moment of each page and filter it. It agrees with the answer, but a real program cannot look at the whole table.

### Optimal

Read the clock. Then ask for the page after the mark, keep the rows before `start`, send them, and move the position to the last of them. When fewer than `limit` rows were yours, the run is over, because everything behind them is later. Return the position.

## Writing The Solution

Read the input, call `send_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per run for m rows received and the extra space is O(limit).

Common mistake: Using the clock at the end of the reading as the next mark. It jumps over all that changed while you read.

**Fix the end before you begin, and remember a position, not a count.**
