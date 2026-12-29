## Problem

**For every field, name the resumes whose list differs, comparing as a set, as a bag or in order.**

```text
Input
1
{"kinds": {"languages": "set", "jobs": "bag", "cities": "list"}, "resumes": [{"id": 4, "key": {"languages": ["Hindi", "Nepali"], "jobs": ["Hotel Sagar", "Lotus Inn"], "cities": ["Goa", "Delhi"]}, "read": {"languages": ["Nepali", "Hindi"], "jobs": ["Lotus Inn", "Hotel Sagar"], "cities": ["Goa", "Delhi"]}}, {"id": 9, "key": {"languages": ["English"], "jobs": ["Hill View", "Hill View"], "cities": []}, "read": {"languages": ["English", "Hindi"], "jobs": ["Hill View"], "cities": null}}]}

Output
{"cities": [], "jobs": [9], "languages": [9]}
```

Resume 4 differs only in an order that does not matter. Resume 9 has one language too many and one job too few.

## Understand The Problem

- `kinds` is the customer's decision about each field, not a guess from the data.
- A record is a dict, and Python can neither put dicts into a `set` nor sort them.
- An absent field, `null` and `[]` mean the same thing.

> **Note:** This report says only right or wrong for a whole list. How many of its items were found is the next question, and it needs its own numbers.

## Coming Up With The Solution

### Example 1: the jobs of one waiter

Key: Sagar, Sagar, Lotus. Read: Sagar, Lotus, Lotus. As a set both are Sagar and Lotus, so equal. As a bag the first has two at Sagar and the second one, so wrong.

**Why this example?** Both have three items and the same two names, so only the counts tell them apart.

### Brute force

Tick off each item of one list in a copy of the other. It works on dicts as they are, but for k items it takes about k² comparisons.

### Optimal

Write every item as one text with its names sorted. Now the set, the sorted list and the plain list are all easy to compare, and one small function gives the right shape for the field's kind.

## Writing The Solution

Read the input, call `wrong_lists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) for a list of k items and the extra space is O(k).

Common mistake: Checking a bag by the same different items and the same length. Two at Sagar and one at Lotus then looks like one at Sagar and two at Lotus.

**Bring each list into the shape that keeps exactly what matters, and then compare with one plain `!=`.**
