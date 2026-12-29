## Problem

**Write a mixed batch of linked rows so that the database never refuses, and report what cannot be written.**

```text
Input
1
{"rows": [{"table": "client", "id": "CL-1"}, {"table": "site", "id": "ST-1", "client": "CL-1"}], "save": [{"table": "shift", "id": "SH-1", "site": "ST-2", "worker": "W-1"}, {"table": "site", "id": "ST-2", "client": "CL-2"}, {"table": "worker", "id": "W-1", "boss": null}, {"table": "client", "id": "CL-2"}, {"table": "shift", "id": "SH-2", "site": "ST-7", "worker": null}], "delete": ["ST-1"]}

Output
{"held": ["SH-2"], "rows": {"CL-1": [], "CL-2": [], "SH-1": ["ST-2", "W-1"], "ST-2": ["CL-2"], "W-1": []}}
```

Four rows go in, `SH-2` is held for its unknown site, and `ST-1` is deleted.

## Understand The Problem

- A row needs its parents when it is saved, and must have no children when it is deleted.
- Held is catching: whoever needs a held row is held too.
- A new version can move a row away from its old parent and set that parent free.

> **Note:** Some databases can check the links only at the end of a transaction. Then the order inside does not matter, but one row without a parent still stops everything, so you must find the held rows anyway.

## Coming Up With The Solution

### Example 1: a site that is replaced

`ST-1` has the shift `SH-1`. The batch brings `ST-2`, moves `SH-1` there and deletes `ST-1`. Saving first: `ST-2`, then `SH-1`. Now nothing points to `ST-1`, and it goes. Deleting first, `ST-1` still has its shift and would be held for nothing.

**Why this example?** It is the case where every step is allowed, but only in one order.

### Brute force

Judge each row alone by following its links to the end of every chain. It is right, but walks the same chains again and again.

### Optimal

Go over the waiting rows in rounds, and save those whose parents are all there. A round that saves nothing ends it: the rest is held, rings too. Then rounds of deletes, taking rows without children.

## Writing The Solution

Read the input, call `load`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · b) calls per case and the extra space is O(b).

Common mistake: Trusting a fixed order of the tables. It works until a table points to itself, as workers do with their supervisors.

**Build from the top down, take apart from the bottom up.**
