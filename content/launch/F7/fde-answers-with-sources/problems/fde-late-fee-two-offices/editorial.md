## Problem

**Decide between an answer, both answers side by side, and one good question.**

```text
Input
1
{"student": {"campus": "city", "course": "law", "level": "pg"}, "claims": [{"source": 1, "office": "exam office", "only": {}, "fee": 200}, {"source": 2, "office": "exam office", "only": {"level": "phd"}, "fee": 0}, {"source": 3, "office": "college", "only": {}, "fee": 500}]}

Output
{"fees": [200], "sources": [1]}
```

Source 2 is for PhD students, source 3 for a weaker office. Only Rs 200 remains.

## Understand The Problem

- Fees are compared, not sources: if two rules say the same, there is nothing to ask.
- "A value that no claim names" is a real student: the one whom only the general rule reaches.
- Several fees in the result are no failure. The student sees both and can take them to the office.

> **Note:** The order of offices is the university's decision. Get it from them in writing; do not let the model guess it.

## Coming Up With The Solution

### Example 1: a fee that depends on campus and level together

Everybody pays 200, PhD students of the north campus 0. Level unknown, campus north: 0 or 200, so ask for the level. Level unknown, campus city: always 200, so say it.

**Why this example?** The same unknown fact matters for one student and not for the next.

### Brute force

Write out all possible students, at most 5 × 5 × 5. For each claim look for a fitting one that beats it. Then compare every pair of students that differs in one fact, which is some thousand pairs.

### Optimal

Settle one full student in a small function: fit, strongest office, most exact. Call it for each combination and store the fees by the three facts. For each unknown fact in order compare every student with the twin that has the first value of this fact.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v³ · c) per case, v the values of a fact, at most 5 and the extra space is O(v³).

Common mistake: Taking `None` for "ordinary student". The helper then tells a PhD student to pay a fee that does not exist for them.

**Ask only when the answer depends on it, and never hide that two offices disagree.**
