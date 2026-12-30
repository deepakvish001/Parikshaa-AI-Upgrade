## Problem

**Choose the workers for urgent reports, the shared workers and the size of a bulk piece so that both promises hold at a price within the budget.**

```text
Input
2
{"arrivals": [[0, 2], [2, 0], [0, 0], [1, 0], [0, 0], [2, 0]], "bulk_work": 6, "open_time": 1, "urgent_limit": 2, "bulk_limit": 12, "urgent_price": 15, "shared_price": 20, "budget": 55}
{"arrivals": [[0, 2], [2, 0], [0, 0], [1, 0], [0, 0], [2, 0]], "bulk_work": 6, "open_time": 1, "urgent_limit": 2, "bulk_limit": 15, "urgent_price": 15, "shared_price": 20, "budget": 40}

Output
{"urgent_only": 1, "shared": 2, "piece": 6}
urgent:ok bulk:ok cost:ok
{"urgent_only": 1, "shared": 1, "piece": 6}
urgent:ok bulk:ok cost:ok
```

Both shared workers are busy with the bundles for 7 minutes. Only the worker kept aside can send the urgent reports in time.

## Understand The Problem

- Being first in the queue does not help while no worker is free.
- An urgent-only worker is always near, but idle whenever nothing urgent comes.
- The pieces of a bundle may be sent side by side by several workers.

> **Note:** The judge does not compare your design with ours. It plays the same morning with yours.

## Coming Up With The Solution

### Example 1: how the piece changes the work

Say a bundle has 12 minutes of work and opening takes 2. In one piece it keeps a worker for 14 minutes. In pieces of 4 it takes 3 times 6, so 18 minutes of work, but a worker is back after 6. In pieces of 1 it takes 36.

**Why this example?** Smaller pieces buy a quick return with more work. That extra work may need one more worker.

### Brute force

31 times 30 pairs of workers with 30 pieces are 27,900 designs, and a morning has hundreds of jobs.

### Optimal

Two sums throw out most pairs without a run. All urgent reports of any stretch of minutes must fit into the hands there are, and so must all pieces, with their opening, into the shared ones. Order the other pairs by price and run each with every piece. The first design that holds is the cheapest. No number can be fixed before the others: a smaller piece can save an urgent-only worker or cost a shared one.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(pairs left · bulk_work · minutes) and the extra space is O(jobs waiting).

Common mistake: Giving each queue its own workers and adding them up. The bulk queue leaves gaps in which shared workers could send urgent reports.

**Priority decides who is next, but only a free worker makes it quick: keep some aside, or keep the long jobs short.**
