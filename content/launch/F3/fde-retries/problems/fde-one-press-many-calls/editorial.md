## Problem

**Work out what one press does to the courier when every layer repeats and the courier is silent.**

```text
Input
1
[{"name": "till", "tries": 2, "timeout": 21, "wait": 3}, {"name": "connector", "tries": 2, "timeout": 10, "wait": 1}]

Output
{"calls": 4, "failed_at": 45, "late": 0, "most_open": 1}
```

Two tries above and two below make four calls. The till waits exactly as long as one run lasts, so nothing overlaps and nothing is late.

## Understand The Problem

- `failed_at` depends on both numbers: the till's `timeout` and how soon the one below gives up.
- Calls below go on after a timeout above, so they are counted in any case.
- A late call is the dangerous one: it may book a pickup that the clerk believes to have failed.

> **Note:** The cure is dull. Keep the tries in one layer, set the others to 1, and give each layer a longer `timeout` than the run below it.

## Coming Up With The Solution

### Example 1: a hasty till

The till has 2 tries, `timeout` 5, `wait` 2. The connector has 3 tries, `timeout` 4, `wait` 1, so its run lasts 14. The runs begin at 0 and 7, the calls at 0, 5, 10 and 7, 12, 17. The till says "failed" at 12: two calls are late.

**Why this example?** The till is done at 12, but the last call at the courier ends only at 21.

### Brute force

Play every program as an object with a queue of events. It is a good check, but it handles each start, timeout and "failed" of every run, and with 5000 calls there are thousands of them for one sheet.

### Optimal

One run of a layer always looks the same. Describe it by the starts of its courier calls and by its length, and begin at the courier. For each layer upwards, a try lasts the smaller of `timeout` and the length below; copy the starts once for each try. In the end count the starts from `failed_at` on, and walk over all starts and ends, ends first.

## Writing The Solution

Read the input, call `one_press`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c log c) for c calls at the courier and the extra space is O(c).

Common mistake: Multiplying the tries and stopping there. The 27 is right, but the customer's trouble is the calls that come after "failed".

**Tries in layers multiply, and a timeout above stops nothing below.**
