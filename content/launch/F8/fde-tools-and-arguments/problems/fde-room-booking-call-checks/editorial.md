## Problem

**Name everything that is wrong with the arguments, at most one problem for each field.**

```text
Input
1
{"schema": {"room_type": {"type": "string", "required": true, "allowed": ["single", "twin", "deluxe"]}, "nights": {"type": "integer", "required": true, "min": 1, "max": 30}, "breakfast": {"type": "boolean"}}, "args": {"room_type": "twin", "nights": 45}}

Output
[["nights", "too_big"]]
```

Only `nights` breaks a rule: 45 is more than 30. The breakfast field may stay away.

## Understand The Problem

- `unknown` is found by looking at what came; `missing` is found by looking at the schema. One walk cannot see both.
- 0, `False` and an empty text were really sent. Only `None` and an absent field are missing.
- The order of the list matters: a value of the wrong type cannot be compared with a minimum.

> **Note:** Ready libraries do this for a full schema language. Knowing these five questions helps you to read what such a library reports.

## Coming Up With The Solution

### Example 1: a day room for a short rest

The schema wants `hours`, an integer from 1 to 6, required. The model sends `hours` 0 and `pool` true. The first walk finds `pool`, which is unknown. The second finds 0: it is there, it is an integer, and it is below 1. Two problems are returned together.

**Why this example?** It has one problem from each of the two walks, and a 0 that is not missing.

### Brute force

Join the names of both dicts, sort them, and ask the questions for each name. It gives the same list, with a sort that nobody needs.

### Optimal

First collect the fields that the schema does not have. Then walk over the schema: missing, type, allowed, smallest, biggest, and stop at the first that fits. Test booleans before integers, because in Python `True` is an integer too.

## Writing The Solution

Read the input, call `check_arguments`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per case and the extra space is O(f).

Common mistake: Writing `if not value` for a missing field. Zero guests then looks like "nothing sent", and when the field is not required the booking for 0 guests goes through again.

**Check what came against the schema, and the schema against what came.**
