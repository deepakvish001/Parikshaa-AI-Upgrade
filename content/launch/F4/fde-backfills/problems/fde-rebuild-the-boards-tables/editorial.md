## Problem

**Find every job and month that a reload touches, and say what may run together and what must wait.**

```text
Input
1
{"jobs": [{"makes": "use", "reads": [{"table": "readings", "ago": 0}]}, {"makes": "compare", "reads": [{"table": "use", "ago": 0}, {"table": "use", "ago": 1}]}, {"makes": "staff", "reads": [{"table": "rosters", "ago": 0}]}], "loaded": {"readings": ["2025-04"]}, "last": "2025-06"}

Output
{"stuck": [], "waves": [["2025-04 use"], ["2025-04 compare", "2025-05 compare"]]}
```

In sample 1 April's use is touched directly. `compare` reads use of its own month and of the month before, so its April and May follow in wave 2.

## Understand The Problem

- A change moves forwards in time by `ago` months, never backwards.
- A run waits only for runs of this plan; other tables stand ready.
- `stuck` is a message to the IT cell: their own job list has a loop.

> **Note:** Within a wave the jobs may run side by side, so the number of waves tells how long the night will be.

## Coming Up With The Solution

### Example 1: bills and arrears over three months

Bills read readings; arrears read bills and last month's arrears. Loaded: March and April, `last` is May. Wave 1: bills of March and April. Wave 2: arrears of March. Wave 3: arrears of April, which wait for two runs. Wave 4: arrears of May, although May's bills never changed.

**Why this example?** April's arrears have two reasons to wait, and the later one decides.

### Brute force

Go over all months and jobs until nothing new turns up, then search all remaining runs for each wave. Correct, but a long chain of arrears makes as many waves as months, and each one looks at everything.

### Optimal

Follow each changed table month to the runs that read it, once. Count for each run how many runs feed it. Runs with 0 are wave 1. When a wave ends, lower the counts of its readers; those that reach 0 are the next wave. What never reaches 0 is stuck.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + e) per case, r runs and e reads between them and the extra space is O(r + e).

Common mistake: Ordering only the job names. Then the arrears of all months start together, and each month begins with an old balance.

**Put runs in order, not jobs, and say aloud which ones can never start.**
