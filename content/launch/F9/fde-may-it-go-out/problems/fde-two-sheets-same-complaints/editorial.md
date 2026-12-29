## Problem

**Say for each complaint what happened to it between the two versions.**

```text
Input
1
{"truth": {"C-7": "late", "C-12": "cold", "C-31": "missing", "C-40": "spilt", "C-55": "late"}, "old": [{"id": "C-7", "kind": "late"}, {"id": "C-12", "kind": "late"}, {"id": "C-31", "kind": "missing"}, {"id": "C-40", "kind": "cold"}, {"id": "C-55", "kind": "late"}], "new": [{"id": "C-40", "kind": "late"}, {"id": "C-31", "kind": "late"}, {"id": "C-12", "kind": "cold"}, {"id": "C-7", "kind": "late"}, {"id": "C-55", "kind": "late"}]}

Output
{"both_right": 2, "both_wrong": 1, "broken": ["C-31"], "left_out": 0, "mended": ["C-12"]}
```

Both sheets have three right answers, but C-12 was mended and C-31 was broken, so the equal totals hide two changes.

## Understand The Problem

- The sheets have their own order, so only the ID joins them.
- `None` is an answer that is wrong; a missing line is no answer at all.
- The later line of a complaint is the one the sorter finished with.

> **Note:** Read the broken list with the customer first. Three broken complaints about unsafe food weigh more than ten mended ones about lateness.

## Coming Up With The Solution

### Example 1: a small evening

Truth has C-1 late and C-2 cold. Old says cold, cold. New says late, and has no line for C-2. C-1 was wrong and is right, so it is mended. C-2 cannot be compared, so `left_out` is 1.

**Why this example?** It shows that an unfinished run must not look like a bad version.

### Brute force

For each complaint search both sheets from the end. It is right, but with 300 complaints and 400 lines it reads up to 240,000 lines for one report.

### Optimal

Build one dict for each sheet; writing the same key again keeps the later line. Then walk over the sorted IDs of `truth`. Count the ones that a sheet does not hold, and put the rest into one of four groups by two yes-or-no questions.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c log c + s) per case and the extra space is O(c + s).

Common mistake: Joining the sheets line by line with `zip`. The second run finished in another order, so the answers of different complaints are compared.

**A total says how many, the pairs say which.**
