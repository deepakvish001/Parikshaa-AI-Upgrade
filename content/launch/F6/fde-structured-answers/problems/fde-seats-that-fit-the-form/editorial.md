## Problem

**Compare a dict with a list of field rules and name the first fault of every field.**

```text
Input
2
{"request": {"kind": "flight", "travellers": "two", "class": "cheap"}, "fields": [{"name": "kind", "type": "text", "required": true, "allowed": ["flight", "train"]}, {"name": "travellers", "type": "whole", "required": true, "min": 1, "max": 9}, {"name": "class", "type": "text", "required": false, "allowed": ["economy", "business"]}, {"name": "to", "type": "text", "required": true}]}
{"request": {"travellers": 40, "to": "Leh"}, "fields": [{"name": "travellers", "type": "whole", "required": true, "min": 1, "max": 9}, {"name": "to", "type": "text", "required": true}, {"name": "class", "type": "text", "required": false}]}

Output
[{"field": "travellers", "problem": "wrong type"}, {"field": "class", "problem": "not allowed"}, {"field": "to", "problem": "missing"}]
[{"field": "travellers", "problem": "out of range"}]
```

Three fields have a fault and each is reported once, in the order of `fields`. In case 2 only the number is too large.

## Understand The Problem

- `fields` gives the order of the report, not `request`.
- `None` and a text of spaces mean that nothing was given.
- `0` and `False` are given values.

> **Note:** In a project you would often use a schema library for this. It has to answer the same questions, so know what it says about `True` and `2.0`.

## Coming Up With The Solution

### Example 1: a hotel request with three fields

`nights` is `0` with `min` 1, `breakfast` is `"yes"` with the type `yesno`, `to` is `"Goa"`. The zero is given and a whole number, but below 1: `out of range`. The text `"yes"` is not `True`: `wrong type`. Goa is fine.

**Why this example?** It shows that every question makes sense only after the one before it has been answered.

### Brute force

Collect four lists over all fields, one for each problem, and then search them for every field. It works for a form of 12 fields, but the order of the questions is hidden in the order of the lists.

### Optimal

Write one helper that takes a value and its field and returns the first problem. Ask in order: is it there, is the type right, is it within the limits, is it allowed. The main function only collects the answers and adds the unknown keys, sorted.

## Writing The Solution

Read the input, call `check_request`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f + k log k) per case and the extra space is O(f + k).

Common mistake: Writing `isinstance(value, int)` for a whole number. `True` passes, and the airline gets one traveller that nobody asked for.

**JSON that can be read is not yet JSON that is right.**
