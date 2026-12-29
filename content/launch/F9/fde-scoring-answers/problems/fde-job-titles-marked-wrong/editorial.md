## Problem

**Mark each reading against Meera's texts after the same small cleaning on both sides, and tell which ones the cleaning rescued.**

```text
Input
1
{"answers": [{"id": 11, "read": "STAFF NURSE.", "accepted": ["Staff Nurse"]}, {"id": 12, "read": "Lab Technician", "accepted": ["Lab Technician", "Lab Tech"]}, {"id": 13, "read": "Ward Boy", "accepted": ["Ward Assistant"]}, {"id": 14, "read": null, "accepted": ["Dialysis Technician"]}]}

Output
{"rescued": [11], "right": 2, "wrong": [13, 14]}
```

Resume 11 matches after cleaning, 12 matched before it, 13 and 14 do not match. So two are right, and only 11 was rescued.

## Understand The Problem

- `accepted` may hold several spellings that the desk is happy with.
- An empty `accepted` is an answer too: this resume names no job.
- `rescued` lets Meera look at exactly the answers that the cleaning turned from wrong to right.

> **Note:** Each cleaning rule should be written in the report. A score that rose because the cleaning became softer is not a better reader.

## Coming Up With The Solution

### Example 1: three readings of one hospital's list

Accepted is `O.T. Nurse`. `o.t.  nurse,` becomes `o.t. nurse` and is right and rescued. `OT Nurse` stays `ot nurse` and is wrong, until the desk adds that spelling to its list.

**Why this example?** It shows that a new spelling is the desk's decision and not one more line of cleaning.

### Brute force

Build the clean text letter by letter and compare it with each accepted text in a loop. It takes the same time, but the rules are harder to see in the code.

### Optimal

Write `clean` once and send both sides through it. Decide the empty list first, then test membership. For `rescued` compare the raw texts once more. Every letter is read a few times only.

## Writing The Solution

Read the input, call `mark_titles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total text) and the extra space is O(total text).

Common mistake: Cleaning only what the reader wrote. Meera's own list was typed by hand and has capitals, dots and double spaces too.

**Clean both sides by the same few rules, and show what the cleaning changed.**
