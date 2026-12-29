## Problem

**Say for each field how the results of two mappings differ on the same rows.**

```text
Input
1
{"old": {"metal": {"from": "Metal", "steps": ["trim"]}, "size": {"from": "Size", "steps": ["trim"]}, "stones": {"from": "Stones", "steps": ["trim", "whole"]}, "tray": {"from": "Tray", "steps": []}}, "new": {"metal": {"from": "Metal", "steps": ["trim", "upper"]}, "size": {"from": "Size", "steps": ["trim", "whole"]}, "stones": {"from": "Stones", "steps": ["trim", {"swap": {"-": ""}}, "whole"]}, "finish": {"from": "Finish", "steps": []}}, "rows": [{"Metal": "GOLD", "Size": "free", "Stones": "-"}, {"Metal": "gold", "Size": "12", "Stones": "3"}, {"Metal": "gold", "Size": "14", "Stones": "0"}]}

Output
{"added": ["finish"], "changed": [{"after": null, "before": "free", "field": "size", "gained": 0, "lost": 1, "other": 2, "row": 1}, {"after": "GOLD", "before": "gold", "field": "metal", "gained": 0, "lost": 0, "other": 2, "row": 2}], "gone": ["tray"], "harmless": ["stones"]}
```

`size` comes first because one value is lost: `free` cannot be a number. `metal` differs in two rows, but nothing is lost there. `stones` was edited and gives the same as before.

## Understand The Problem

- The rules are not compared by reading them; their results are.
- `null` and `""` look the same on every page, so a move between them is no news.
- A lost value is worse than a changed one, so it leads the list and the example.

> **Note:** `harmless` means harmless on these rows. Take rows of a busy day, not ten lines written for the test.

## Coming Up With The Solution

### Example 1: a mangalsutra workshop whose rule for `clasp` was edited

Yesterday has three rows. Old gives `hook`, `null`, `S`; new gives `HOOK`, `ring`, `null`. The first row is other, the second gained, the third lost. The counts are 1, 1 and 1, and the example is row 3.

**Why this example?** The first different row is row 1, but row 3 is the one that the staff must see.

### Brute force

For every field run both versions over all rows again and put a letter beside each row. It is clear, but with 15 fields the same rows are worked out 15 times.

### Optimal

Run each version once and keep both lists of results. For each shared field walk down the two lists together. Skip equal values and pairs without any value, name the rest, count them, and remember the first lost and the first different row. A field without any different row is harmless if its rule was edited.

## Writing The Solution

Read the input, call `compare_mappings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(fields · rows) per case and the extra space is O(fields · rows).

Common mistake: Testing `not value` to find empty ones. A making charge that went from 0 to nothing is then not seen at all.

**Do not argue about a changed rule; run both and show the rows.**
