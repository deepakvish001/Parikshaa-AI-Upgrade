## Problem

**Sort every read number into right, mixed-up unit, too high, too low or missing, for each field.**

```text
Input
1
{"rules": {"experience": {"abs": 2, "pct": 5}, "salary": {"abs": 0, "pct": 5}}, "rows": [{"field": "experience", "key": 36, "read": 35}, {"field": "salary", "key": 50000, "read": 600000}, {"field": "salary", "key": 40000, "read": 43000}, {"field": "salary", "key": 30000, "read": null}]}

Output
{"experience": {"high": 0, "low": 0, "missing": 0, "right": 1, "unit": 0}, "salary": {"high": 1, "low": 0, "missing": 1, "right": 0, "unit": 1}}
```

35 months are close enough, 600000 is twelve times 50000, 43000 is above the allowed 42000, and one salary is missing.

## Understand The Problem

- `abs` helps where the numbers are small, `pct` where they are big. One of the two is enough.
- `unit` faults share one cause, so one line in the prompt can mend them all.
- `high` and `low` apart show whether the reader leans to one side.

> **Note:** Ask the customer for the limits. How wrong a number may be is her decision and not a question of programming.

## Coming Up With The Solution

### Example 1: a job of 7 months

Rule: abs 1, pct 10. For key 7, ten percent is 0.7, but abs allows 1, so 8 is right. 9 is 2 away: high. 84 is exactly 12 times 7: unit.

**Why this example?** Here the absolute limit decides, which the percent alone would refuse.

### Brute force

Work out the lowest and the highest allowed number with exact fractions and check where the reading lies. This is right, but three pairs of limits are easy to mix up.

### Optimal

Write `close(r, k)` in whole numbers and call it for the reading, for twelve times the reading and for twelve times the key. Go through the verdicts in the given order and count. Each row takes a few steps.

## Writing The Solution

Read the input, call `number_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows) and the extra space is O(fields).

Common mistake: Taking the percent of what was read. A reading of 111000 for 100000 then gives itself 11100 of room and passes.

**Measure from the truth, and keep a wrong unit apart from a wrong number.**
