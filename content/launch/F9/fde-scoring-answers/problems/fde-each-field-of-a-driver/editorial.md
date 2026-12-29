## Problem

**Count for every field how often it was right, wrong, left empty or made up, and name the field to check first.**

```text
Input
1
{"fields": ["licence", "city"], "resumes": [{"key": {"licence": "HMV", "city": "Pune"}, "read": {"licence": "HMV", "city": "Nashik"}}, {"key": {"licence": "LMV", "city": "Ujjain"}, "read": {"licence": "LMV", "city": ""}}, {"key": {"licence": "HMV"}, "read": {"licence": null, "city": "Pune", "name": "Ram"}}]}

Output
{"check_first": "city", "fields": {"city": {"invented": 1, "missing": 1, "right": 0, "wrong": 1}, "licence": {"invented": 0, "missing": 1, "right": 2, "wrong": 0}}}
```

City has one fault of each kind and licence has only one missing value, so Balwinder should check the city first.

## Understand The Problem

- `missing` costs a phone call to the driver. `invented` is worse, because nobody sees that something is not true.
- `0` and `False` are facts from the resume.
- `read` can be `None` as a whole; then every value of the key is missing.

> **Note:** The pair of nothing and nothing stays out, or a field that almost no resume has would look nearly perfect.

## Coming Up With The Solution

### Example 1: the badge number of four drivers

Key 41, 42, nothing, nothing. Read 41, nothing, 43, nothing. That is one right, one missing and one invented, and the fourth driver is not counted.

**Why this example?** The four rows of the table with a nothing or a match appear once each.

### Brute force

Make a long list with one label for each resume and field, then count each label again and again. The numbers are right, but the list is as long as the whole data.

### Optimal

Keep four counters a field. Work out two answers, does the key hold a value and does the reading, and the four branches follow from them. Compare values by the way JSON writes them. Each field of each resume is seen once.

## Writing The Solution

Read the input, call `field_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · f) and the extra space is O(f).

Common mistake: Writing `if not value`. Then a driver with 0 accidents looks like a driver with an empty form, and the best resumes are scored as failures.

**First ask whether there is a value at all, and only then whether it is the same.**
