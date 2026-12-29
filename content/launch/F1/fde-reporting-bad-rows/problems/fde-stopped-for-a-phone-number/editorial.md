## Problem

**Decide for each row whether it goes in, and what the school is told about it.**

```text
Input
1
{"levels": {"no_phone": "warning", "no_name": "error", "bus_far": "warning"}, "rows": [{"row": 5, "found": ["no_phone"], "agreed": []}, {"row": 6, "found": ["no_name"], "agreed": []}, {"row": 9, "found": ["bus_far", "no_phone"], "agreed": ["no_phone"]}]}

Output
{"loaded": [5, 9], "messages": [[5, "warning", "no_phone"], [6, "error", "no_name"], [9, "warning", "bus_far"]], "stopped": [6]}
```

A missing phone is only a warning, so row 5 goes in and is told. Row 6 has an error. In row 9 one warning has already been agreed to, and the other is new to the school.

## Understand The Problem

- The level comes from the officer's table and not from your code.
- `agreed` is the school's voice, and it counts only for warnings.
- A stopped row still tells its warnings, so that one repair is enough.

> **Note:** Keep who agreed and when. A year later somebody will ask why the phone is empty.

## Coming Up With The Solution

### Example 1: a row with three codes

Found are `bus_far` (warning), `twice` (error) and `height_odd`, which is not in the table. Errors are `twice` and `height_odd`, warnings are `bus_far`. The row is stopped, and the messages come as `twice`, `height_odd`, `bus_far`.

**Why this example?** It holds all the choices: a known error, a known warning and a code that nobody has seen.

### Brute force

Make one long list for the whole sheet with place, level and order, and sort it. Then find the stopped rows in it. It works, but you sort what was nearly in order already.

### Optimal

Take one row at a time. Look up each code with `error` as the default. Put it into the row's errors, or into its warnings when the school has not agreed, or nowhere. If there are errors the row is stopped. Then write the errors and after them the warnings.

## Writing The Solution

Read the input, call `sort_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per row for k codes and the extra space is O(k).

Common mistake: Letting an unknown code fall through every `if`. A new check goes live on Friday, and its findings are silent until somebody opens the table.

**Decide by the level, and let the unknown be strict.**
