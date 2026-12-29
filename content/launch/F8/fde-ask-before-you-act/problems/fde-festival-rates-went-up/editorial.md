## Problem

**First list what would change, then make exactly those changes where nothing has moved.**

```text
Input
1
{"rows": [{"sku": "OIL-1", "group": "oil", "price": 220000}, {"sku": "OIL-2", "group": "oil", "price": 13500}, {"sku": "DAL-1", "group": "dal", "price": 14000}], "rule": {"group": "oil", "percent": 2, "step": 50}, "between": [["set", "OIL-9", "oil", 50000]]}

Output
{"dry": {"biggest": "OIL-1", "changes": [{"new": 224400, "old": 220000, "sku": "OIL-1"}, {"new": 13750, "old": 13500, "sku": "OIL-2"}]}, "early": 0, "real": {"skipped": [], "written": ["OIL-1", "OIL-2"]}, "sheet": {"DAL-1": 14000, "OIL-1": 224400, "OIL-2": 13750, "OIL-9": 50000}}
```

Two oils are shown, OIL-1 with the biggest change. The new OIL-9 came after that, so the real run does not touch it.

## Understand The Problem

- The dry run only reads.
- A row whose price stays the same is no change.
- `old` is part of the agreement: it says what she saw.

> **Note:** Show a person the number of changes and the biggest one first. "1,140 changes" would have stopped this run at once.

## Coming Up With The Solution

### Example 1: a tailor who chalks the line before he cuts

Prices 100 and 200, 10 percent, step 1. Shown: 100 to 110, 200 to 220. Then 200 is set to 210 by hand. The real run writes 110 and skips the second.

**Why this example?** A second working out of the rule would give 231, a price that nobody ever agreed to.

### Brute force

Take the multiples on both sides of the exact price, keep the nearer one, and compare each change with all others. Slow, but every rule can be seen in it.

### Optimal

The dry run walks over the rows once, with whole numbers for the rounding. The real run walks over the shown list, compares the price with `old`, and writes `new` or skips.

## Writing The Solution

Read the input, call `dry_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Running the same function twice, once with a flag "write". The sheet has moved in between, so the second run does something that nobody saw.

**What was shown is what is done, or it is not done.**
