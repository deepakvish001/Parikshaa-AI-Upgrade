## Problem

**Find a machine, a number of replicas and a `batch_ms` that carry the lookups, keep the replicas close behind the primary and stay within the budget.**

```text
Input
2
{"lookups": 6000, "desk": 200, "writes": 20, "write_units": 3, "batch_units": 10, "apply_ms": 10, "limit_ms": 100, "machines": [[2000, 90], [5000, 190]], "budget": 550}
{"lookups": 6000, "desk": 200, "writes": 300, "write_units": 3, "batch_units": 10, "apply_ms": 10, "limit_ms": 100, "machines": [[2000, 90], [5000, 190]], "budget": 800}

Output
{"machine": 0, "replicas": 5, "batch_ms": 30}
primary:ok replicas:ok behind:ok cost:ok
{"machine": 1, "replicas": 3, "batch_ms": 10}
primary:ok replicas:ok behind:ok cost:ok
```

With few writes the small machines win; with many writes they are filled by copying, and fewer big ones are cheaper.

## Understand The Problem

- All writes are done again on every replica, so only the rest of a machine serves patients.
- `batch_ms` counts twice: in the delay itself and in the replica's work.
- The primary never gets lighter by adding replicas.

> **Note:** The staff read from the primary because a patient who has just booked must be on their screen. Patients can live with a small delay.

## Coming Up With The Solution

### Example 1: the room left on a replica

A replica can do 1000 units a second and may use 800. The writes take 300. A batch costs 4 units: every 10 ms that is 400 a second and leaves 100 for lookups. Every 40 ms it is 100 and leaves 400, so a quarter of the replicas is enough.

**Why this example?** Thirty ms more delay saves three machines out of four. Whether that is allowed depends on the limit alone.

### Brute force

5 machines, 60 numbers of replicas and 500 values of `batch_ms` make 150000 designs a case, each run with exact fractions.

### Optimal

Fix the machine and `batch_ms`. The delay limit then tells how busy a replica may be, and 80% is the other limit; take the lower one. Subtract the writes and the batches from that work. The rest serves lookups, and one division gives the fewest replicas. More of them would only cost more. The best `batch_ms` lies somewhere in the middle and changes with every `need`, so go through all of them.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(machines · batch) and the extra space is O(1).

Common mistake: Sizing for the load first and choosing `batch_ms` afterwards. A replica at 80% applies its batches five times slower than an idle one, so the delay belongs in the first calculation.

**Fresher data means more work on every replica, so choose `batch_ms`, the machine and the replicas together.**
