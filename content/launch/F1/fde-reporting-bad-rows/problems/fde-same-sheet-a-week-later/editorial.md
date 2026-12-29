## Problem

**Compare two weekly files part by part, and tell the changes that a total hides.**

```text
Input
1
{"last": [{"id": "S1", "school": "G01", "age": "9"}, {"id": "S2", "school": "G01", "age": "9"}, {"id": "S3", "school": "G02", "age": "8"}, {"id": "S4", "school": "G02", "age": null}, {"id": "S5", "school": "G03", "age": "7"}], "now": [{"id": "S1", "school": "G01", "age": "9"}, {"id": "S3", "school": "G07"}, {"id": "S4", "school": "G07", "age": ""}, {"id": "S8", "school": "G08", "age": "6"}, {"id": "S9", "school": "G08", "age": null}], "columns": ["age"], "limits": {"alike": 80, "percent": 20, "least": 1, "points": 30}}

Output
{"blanks": [{"column": "age", "now": 3, "was": 1}], "gone": ["G03"], "moved": [{"now": 1, "school": "G01", "was": 2}], "new": ["G08"], "renamed": [["G02", "G07"]]}
```

The totals are equal, 5 and 5. Below them one school has a new code, one is gone, one is new, one lost half its children, and the blank ages tripled.

## Understand The Problem

- A rename is proved by the children and not by the code.
- Both sides must agree: most of the old in the new, and most of the new from the old.
- Two limits work together, because 20 percent of a tiny school is one child.

> **Note:** Keep last week's file, or at least its counts and IDs. Without it there is nothing to compare with on Monday morning.

## Coming Up With The Solution

### Example 1: two schools that were joined

`G1` had 10 children and `G2` had 90. All 100 are now in `G5`. From `G1`, 100 percent went there, but they are only 10 percent of `G5`. From `G2` it is 100 and 90. With `alike` 80, `G2` is the old name and `G1` is gone.

**Why this example?** Asked from one side, both would be the old name of one school.

### Brute force

Hold every vanished code against every new one by reading the rows again. For a few codes it is fine; when a district changes all its codes in one night, hundreds are held against hundreds.

### Optimal

Group IDs by school. For each vanished code count where its children are now, only among new codes, and test both shares. Then compare the sizes of all pairs, renamed ones too. For blanks count per column and compare shares by multiplying across.

## Writing The Solution

Read the input, call `what_jumped`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + sorting the codes) for n rows and the extra space is O(n).

Common mistake: Reporting a renamed school as one gone and one new. The import then deletes 90 children and makes them again, without their history.

**Compare the parts, because a total can stand still while everything moves.**
