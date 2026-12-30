## Problem

**Choose machines, disks, a batch size and a zip level so that scans are stored in time, safely, with room, within the budget.**

```text
Input
2
{"scans": 1000, "scan_us": 500, "batch_us": 5000, "zips": [[100, 0], [60, 200], [40, 900]], "limit_ms": 50, "lose": 60, "total_gb": 10000, "disk_gb": 1000, "machine_price": 100, "disk_price": 30, "budget": 400}
{"scans": 1000, "scan_us": 500, "batch_us": 5000, "zips": [[100, 0], [60, 200], [40, 900]], "limit_ms": 50, "lose": 60, "total_gb": 10000, "disk_gb": 1000, "machine_price": 100, "disk_price": 30, "budget": 370}

Output
{"machines": 2, "disks": 3, "batch": 6, "zip": 1}
fresh:ok power_cut:ok room:ok cost:ok
null
no design
```

One zip level saves 4 disks and still leaves the 2 machines enough time; the next level does not.

## Understand The Problem

- A big batch saves disk work, but the first scan waits and more is lost in a power cut.
- A strong zip saves disks, but costs work.
- Fewer machines save money, but each is busier, and it has only 12 places for disks.

> **Note:** Only machines and disks are paid for. Batch and zip cost time, not money.

## Coming Up With The Solution

### Example 1: a batch that is too small, right and too big

Say one machine gets 100 scans a second, and a write costs 9 ms plus 1 ms a scan. With a batch of 1 it is 100% busy and never done. With 3, each batch is 12 ms of work and the machine is 40% busy: 20 ms for the work and 20 ms to fill. With 20 the fill alone is 190 ms.

**Why this example?** The time falls and then rises, so neither end of the range is a safe guess.

### Brute force

All ranges together hold 1.2 million designs for one case.

### Optimal

Look for what has a price. For one zip level and one number of machines, `room` gives the disks, so the cost is known before any batch is tried. Most pairs are too dear and fall there. For the others try the batches up to what `lose` allows; any that is fresh will do, since it is free. No pair is skipped because a smaller number of machines failed or held: more machines can break `fresh` and `power_cut`.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(zips · machines · batches) and the extra space is O(1).

Common mistake: Settling one number at a time: disks first, then zip, then machines. Each step looks cheapest and closes the door on the design that holds.

**When every saving hurts another need, fix the priced numbers first and search the free ones.**
