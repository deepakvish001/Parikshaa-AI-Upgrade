## Problem

**Follow a list of rules that turn one workshop's row into our own record.**

```text
Input
2
{"mapping": [{"to": "design_no", "from": "Item", "steps": ["trim", "upper"]}, {"to": "metal", "from": "Mtl.", "steps": ["trim", {"swap": {"YG": "yellow gold"}}]}, {"to": "net_mg", "from": "Gold wt", "steps": ["trim", "grams"]}, {"to": "making_paise", "from": "Making", "steps": ["trim", "rupees"]}], "row": {"Item": " rn-204 ", "Mtl.": "YG ", "Gold wt": "4.35", "Making": "1,250.5", "Tray": "7"}}
{"mapping": [{"to": "size", "from": "Size", "steps": ["trim"]}, {"to": "stone", "from": "Stone", "steps": [{"swap": {"-": ""}}, "upper"]}, {"to": "colour", "from": "Stone Col", "steps": ["trim"]}], "row": {"Size": "  ", "Stone": "-"}}

Output
{"missing": [], "record": {"design_no": "RN-204", "making_paise": 125050, "metal": "yellow gold", "net_mg": 4350}, "unused": ["Tray"]}
{"missing": ["Stone Col"], "record": {"colour": null, "size": null, "stone": null}, "unused": []}
```

Case 1 cleans the number, swaps the metal and turns weight and money into whole numbers. Case 2 gives three nulls for three reasons, and only one is a missing column.

## Understand The Problem

- The order of the steps belongs to the file, not to your code.
- Empty and missing are both `null` in the record, but only a missing column is reported.
- `unused` is a gift: a new column shows up there on its first day.

> **Note:** Real mapping files stay small on purpose. When a file needs loops, that workshop needs its own code.

## Coming Up With The Solution

### Example 1: an earring workshop that writes silver as `SL`

The rule for `metal` has the steps trim, upper and a swap from `SL` to `silver`. The cell ` sl ` becomes `sl`, then `SL`, then `silver`. With the swap first the table would see ` sl ` and find nothing.

**Why this example?** It shows why the staff must be able to trust the order that they wrote.

### Brute force

Fetch all the cells, then do the first step of every rule, then the second, and so on. The result is the same, but each value's story is spread over many passes and is hard to follow in an error.

### Optimal

Take one rule at a time. Fetch the cell, note the column if it is not in the row, and let the value run through the steps. Stop when it is empty. After the loop write the value or `null`, and compare the row's columns with those the rules named.

## Writing The Solution

Read the input, call `apply_mapping`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rules · steps + columns) per case and the extra space is O(rules + columns).

Common mistake: Going through `float` for money. `4.35 * 100` is a little under 435, and `int` cuts it to 434.

**Put the differences into data, and let one small function obey it exactly.**
