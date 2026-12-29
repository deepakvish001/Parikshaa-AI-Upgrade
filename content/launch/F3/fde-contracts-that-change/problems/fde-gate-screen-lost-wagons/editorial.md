## Problem

**Read each field under its new name, and under its old name only when the new one says nothing.**

```text
Input                                                                         Output
2                                                                             {"late": 45, "loaded": true, "old": ["delay_min", "loaded", "wagon"], "wagon": "BX-41207"}
{"wagon": "BX-41207", "delay_min": 45, "loaded": true}                        {"late": 10, "loaded": true, "old": [], "wagon": "BX-41208"}
{"wagon_no": "BX-41208", "late_min": 10, "is_loaded": true, "zone": "east"}
```

In sample 1 the first record has only old names, so three old names are listed. The second has only new names, so `old` is empty.

## Understand The Problem

- "Not there" means two things: the name is missing, or its value is `null`.
- `0` minutes and `false` are answers, not gaps.
- `old` tells the plant how much of the feed still uses the old names.

> **Note:** When `old` has been empty for some weeks in every zone, the reading of the old names can be deleted.

## Coming Up With The Solution

### Example 1: a wagon that arrived on time in a zone which sends both names

The record has `late_min` 0 and `delay_min` 20. The new name gives 0. That is not `None`, so late is 0 and `delay_min` is never read. With `late_min` as `null` the answer would be 20, and `delay_min` would go into `old`.

**Why this example?** Zero is the value on which a careless check breaks.

### Brute force

Remove every `null` from the record first. Then a plain test whether the name is in the record is enough: the new name, else the old name, else nothing.

### Optimal

Keep the pairs of names in a small table and run one loop over it. Each new name costs one look, and at most one more for the old name. The next rename is one more line in the table.

## Writing The Solution

Read the input, call `read_wagon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per record and the extra space is O(1).

Common mistake: Writing `record.get("late_min") or record.get("delay_min")`. It looks neat, but every wagon that is on time gets the old value, or nothing at all.

**Ask `is None`, never "is it empty", when 0 and false are real answers.**
