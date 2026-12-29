## Problem

**Say how many read skills are true, how many true skills were read, and which skill fails most.**

```text
Input
1
{"aliases": {"mig": "mig welding"}, "resumes": [{"key": ["MIG welding", "Grinding"], "read": ["mig", "Grinding"]}, {"key": ["Arc welding", "Grinding"], "read": ["arc welding", "Pipe fitting"]}]}

Output
{"extra": 1, "found": 3, "missed": 1, "most_extra": "pipe fitting", "most_missed": "grinding", "precision": 75, "recall": 75}
```

Over both resumes 3 skills are found, 1 is extra and 1 is missed, so both percents are 75.

## Understand The Problem

- `precision` answers Murugan's first fear, `recall` the second. One number for both would hide which one happens.
- Several spellings of a skill are one skill, on both sides.
- `None` means that there was nothing to judge.

> **Note:** If one skill stands alone at the top of `most_missed`, a line in the prompt or one more alias may mend it. That is why the report names it.

## Coming Up With The Solution

### Example 1: three resumes of a small factory

Found 1 of 1 read, 2 of 2 read, 1 of 5 read. Together 4 of 8, so precision is 50. The average of 100, 100 and 20 would say 73.

**Why this example?** It shows how two short resumes can hide one long bad one.

### Brute force

Write down every pair of resume and skill for both sides and search each pair in the other list. The counts are right, but every search walks through the whole list.

### Optimal

Clean and rename each skill, then build two sets for the resume. Their common part and their two differences are the three counts. Keep a counter of names for extra and missed, and work out the percents once at the end.

## Writing The Solution

Read the input, call `skill_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all skills) and the extra space is O(different skills).

Common mistake: Making the set first and renaming afterwards, or not making a set at all. Then `MIG` and `GMAW` in one resume count as two finds, and the score looks better than it is.

**One name for each skill, one count for each resume, one division for the whole report.**
