## Problem

**Read a field that may stand under several names, until the day when only the newest name counts.**

```text
Input
1
{"fields": [{"field": "net_weight", "names": ["Wt", "Net Wt", "Net Weight"], "old_until": "2026-06-30", "number": true}], "day": "2026-06-01", "rows": [{"Wt": "4.5"}, {"Net Weight": " 18.2"}, {"Net Wt": "9.1", "Net Weight": "9.1"}, {"Metal": "gold"}]}

Output
{"conflicts": [], "late": [], "old_names": ["Net Wt", "Wt"], "rows": [{"net_weight": "4.5", "row": 1}, {"net_weight": "18.2", "row": 2}, {"net_weight": "9.1", "row": 3}, {"net_weight": null, "row": 4}]}
```

All four rows are loaded. Three find their weight under some name, and the fourth has none anywhere. The two older names that were used are reported.

## Understand The Problem

- A filled cell counts, not a column that is only there.
- Two names that agree are no problem at all; most careful workshops send both.
- `old_names` tells you when the old names can really go: when the list stays empty.

> **Note:** Without a last day the old names stay for ever, and each new engineer has to learn all three.

## Coming Up With The Solution

### Example 1: a toe ring workshop with `Size` and `Ring Size`

Until the end of June both are read. Row 1 has `Size` 14 and `Ring Size` empty: the value is 14. Row 2 has 14 and 14.0: they agree, and 14.0 is kept. Row 3 has 14 and 16: a conflict.

**Why this example?** It holds the three states of a change: only old, both the same, and both but different.

### Brute force

Walk over the sheet once for the old names, once for conflicts, comparing every pair, once for late rows and once for the rest. It is easy to trust and four times as much to read.

### Optimal

For each row and field list the filled names from old to new. Note the older ones. After the last day keep only the newest. Put what is left into a set, as numbers if they are numbers. More than one member is a conflict. Otherwise the last text is the value.

## Writing The Solution

Read the input, call `read_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows · names) per case and the extra space is O(rows · fields).

Common mistake: Letting the newest name win silently. It is right for months, and then a workshop fills the old column carefully and copies yesterday's sheet into the new one.

**During a change both names speak, and when they contradict each other a person decides.**
