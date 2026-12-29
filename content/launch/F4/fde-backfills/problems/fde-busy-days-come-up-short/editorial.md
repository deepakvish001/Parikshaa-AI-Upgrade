## Problem

**Copy every reading from a server that cuts long answers in silence, and say where even that was not possible.**

```text
Input
1
{"first": 1, "last": 4, "cap": 4, "archive": {"1": [30], "2": [12, 15], "3": [40, 41], "4": [7]}}

Output
{"asked": [[1, 4], [1, 2], [3, 4]], "noted": [], "rows": 6, "sorted": true, "sum": 145}
```

The first answer of sample 1 has 4 rows, exactly the limit, so it is not used. The two halves bring 3 rows each, 6 in all.

## Understand The Problem

- `asked` must follow the agreed order: whole, earlier half, later half.
- `rows` and `sum` show that nothing is lost and nothing comes twice.
- `noted` is the honest part: days that nobody can call complete.

> **Note:** If the server can filter by village too, a full day can be split that way.

## Coming Up With The Solution

### Example 1: five days with a limit of 4

Days 1 to 5 hold 0, 1, 0, 3, 2 rows. The whole answer has 4 rows and is dropped. Days 1 and 2 bring 1 row. Days 3 to 5 have 5, so 4 come back and the period is split: day 3 brings 0, days 4 and 5 are full again, then day 4 brings 3 and day 5 brings 2.

**Why this example?** Quiet days are asked for in one go, and only the busy end is cut small.

### Brute force

Ask for every day by itself. That is complete too, apart from the full days, but five years of quiet weeks become 1,800 requests to an old server.

### Optimal

Ask for the period. An answer below the limit is kept. A full one is dropped and both halves are asked for by the same rule. A full single day is kept and noted. The splitting ends because each half is shorter.

## Writing The Solution

Read the input, call `fetch_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) requests, each part is asked for once and the extra space is O(n) rows and O(log d) open halves.

Common mistake: Thinking that a full answer is complete because it contains the last day. The cut can fall between two readings of that day.

**An answer that is exactly as long as the limit is not an answer yet.**
