## Problem

**Rebuild the May income from the bills and explain the gap to the tile by named causes, gym by gym.**

## Understand The Problem

Nobody is lying. The tile is a memory: it holds what the table looked like on 31 different nights at 2. The accountant reads the table as it is today. Between the two, bills were typed late, voided or made for practice.

"Your tile is wrong by 50000 rupees" starts a fight. "5000 practice, 125000 voided later, 180000 typed late, nothing left over" ends one.

> **Note:** Ask how a number is made before you compare with it: which rows, at what time, and does it ever look back?

## Coming Up With The Solution

**Why this example?** Sample 2 puts bills around the job's minute. A bill of 31 May typed at 01:30 on 1 June is in the tile, though its date of typing says June. The one typed at 02:00:00 is not.

For each bill we ask 2 questions: did the job see it, and should it count?

- seen, should not count: `tests` or `voided`
- should count, not seen: `late`
- both yes: no difference
- both no: no difference either, such as a bill voided within a minute

So `shown` minus the first group plus the second must be `rebuilt`. The rest is `unexplained`, and it is the column to look at first. A job that ran twice shows up there.

## Writing The Solution

`desk IS 'TEST'` gives a clear 0 for a NULL desk. With `=` those real sales would disappear from every sum.

[[code-tabs]]

## Testing / Reflection

Test 01:59:59 and 02:00:00, the last night of the month, and a gym without a tile. **Time complexity:** `O(B)` for `B` bills plus the grouping.
