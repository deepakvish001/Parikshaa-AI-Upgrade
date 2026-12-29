## Problem

**Bring a settings file of any age to today's names, and list what was done.**

```text
Input
1
{"file": {"wait_seconds": 30, "lab_url": "10.3.0.4", "title": "Karur"}, "renames": [{"old": "wait_seconds", "new": "wait_ms", "times": 1000}, {"old": "lab_url", "new": "lab_address"}, {"old": "dark", "new": "night_mode"}]}

Output
{"notes": [{"new": "wait_ms", "old": "wait_seconds", "what": "moved"}, {"new": "lab_address", "old": "lab_url", "what": "moved"}], "settings": {"lab_address": "10.3.0.4", "title": "Karur", "wait_ms": 30000}}
```

30 seconds move to `wait_ms` as 30000, the laboratory's address moves unchanged, and `title` is not touched.

## Understand The Problem

- A rename looks at the settings as they are now, after the earlier ones.
- `times` belongs to the old value only; the new one has the new unit already.
- `clash` is the note a person must read: two lines of the file disagree.

> **Note:** Remove the old names from the program only when no hospital's notes mention them any more.

## Coming Up With The Solution

### Example 1: the file of a small eye clinic

`keep` is 2, `keep_hours` is 50. The renames are `keep` to `keep_days`, and `keep_days` to `keep_hours` times 24. The first one moves 2. The second finds `keep_days` 2, makes 48 of it and meets 50: a clash, and 50 stays.

**Why this example?** The clash shows up only because the first rename had been applied before the second one looked.

### Brute force

Join the renames to chains and carry one value along each chain. It gives the same answer, but the notes then have to be sorted back into the order of the renames.

### Optimal

Copy the file. For each rename, oldest first, `pop` the old name, multiply if asked, and look whether the new name is there. Move, or keep the new value and note `same` or `clash`.

## Writing The Solution

Read the input, call `bring_up_to_date`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f + r) per file, f settings and r renames and the extra space is O(f + r).

Common mistake: Looking for old names in the original file. A file from version 2 then stops halfway, with a name that today's program does not know.

**A rename is finished when the last old file is gone, not when the code is merged.**
