## Problem

**Decide for each sheet whether it loads, and tell apart a workshop's mistake from our own.**

```text
Input
1
{"contract": {"columns": [{"name": "net wt", "type": "decimal", "must": true}, {"name": "size", "type": "whole", "must": true}, {"name": "finish", "type": "text", "must": false}], "percent": 5, "together": 2}, "sheets": [{"workshop": "Asha", "columns": [{"name": "net wt", "type": "decimal"}, {"name": "size", "type": "whole"}, {"name": "finish", "type": "text"}, {"name": "tray", "type": "text"}], "rows": 100, "usual": 120, "odd": {"size": 4}}, {"workshop": "Imran", "columns": [{"name": "net wt", "type": "decimal"}, {"name": "size", "type": "whole"}], "rows": 100, "usual": 90, "odd": {"net wt": 6}}, {"workshop": "Lobo", "columns": [{"name": "size", "type": "whole"}, {"name": "finish", "type": "text"}], "rows": 40, "usual": 100, "odd": {}}, {"workshop": "Meera", "columns": [{"name": "size", "type": "text"}, {"name": "finish", "type": "text"}], "rows": 70, "usual": 70, "odd": {}}]}

Output
{"call": [["Imran", [["odd", "net wt"]]], ["Lobo", [["short", ""]]], ["Meera", [["type", "size"]]]], "held": ["Imran", "Lobo", "Meera"], "load": ["Asha"], "ours": [["lost", "net wt", 2]], "tell": [["lost", "finish", 1], ["new", "tray", 1], ["odd", "size", 1]]}
```

Two sheets of four lost `net wt`, so it is reported once as ours. Lobo is still called, because his sheet is also too short, and Meera for her size column.

## Understand The Problem

- `must` marks a column that some report needs; without it a problem is only news.
- A warning never holds a sheet, however many there are.
- `ours` changes who gets a call, not what gets loaded.

> **Note:** The limits belong in the contract, not in the code. The owner changes 5 percent to 8 herself when the season is busy.

## Coming Up With The Solution

### Example 1: five workshops on the day after our template changed

The limit `together` is 3. Four sheets lack `size`, a `must`; one of these four has no rows at all. The empty one counts only as `empty`. So `size` is lost in 3 sheets, exactly enough: it is ours. The empty sheet's workshop is called.

**Why this example?** It touches both edges at once, the limit reached exactly and the sheet that must not be counted.

### Brute force

Write all reasons into one long list and answer every part of the report by reading it again. It is clear, but each reason is counted anew for each sheet.

### Optimal

Judge every sheet alone and keep two lists for it, stops and warnings. Then count the stops over the whole night. Those that reach `together` are ours. Now go over the sheets again: held if there is any stop, called if some stop is not ours. The warnings are counted in the same way.

## Writing The Solution

Read the input, call `decide_night`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sheets · columns) per case and the extra space is O(sheets · columns).

Common mistake: Letting the shared reason disappear from the sheets. Then they have no stop left, and forty sheets load without a weight.

**Judge each source alone, then look for a common cause before you pick up the phone.**
