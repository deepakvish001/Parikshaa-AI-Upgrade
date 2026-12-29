## Problem

**Say who has seen one page, through which way first, and for whom the trail cannot tell.**

```text
Input
1
{"file": "F-88", "rev": 3, "trail": [{"kind": "answer", "at": "2026-03-02T10:00", "who": "ira", "id": "N1", "found": ["F-88", "F-12"], "sources": [["F-88", 3]], "used": []}, {"kind": "open", "at": "2026-03-02T11:30", "who": "bala", "file": "F-88", "rev": 4}, {"kind": "pass", "at": "2026-03-02T12:15", "who": "chitra", "id": "N1"}, {"kind": "answer", "at": "2026-03-02T13:00", "who": "dev", "id": "N2", "found": ["F-12"], "sources": [["F-12", 1]], "used": []}]}

Output
{"saw": [{"at": "2026-03-02T10:00", "how": "N1", "who": "ira"}, {"at": "2026-03-02T11:30", "how": "file", "who": "bala"}, {"at": "2026-03-02T12:15", "how": "N1", "who": "chitra"}], "unclear": []}
```

`N1` was written from revision 3, so it carries the page: to Ira at 10:00 and to Chitra when it was passed on. Bala opened a later revision, which has the page too.

## Understand The Problem

- An answer is a copy of its sources, also of the answers it used.
- What was only found was never seen.
- A lost line means "we do not know", not "no".

> **Note:** This works only because each answer kept its sources and their revisions on the day it was written. A trail cannot be made afterwards.

## Coming Up With The Solution

### Example 1: a hospital that asks who read a wrong lab report

Note `A` used the report, note `B` used `A`, note `C` used `B` and the lost `X`, note `D` used only `X`. `A`, `B` and `C` carry it, `D` is unclear. A doctor who read `D` on Monday and `B` on Friday has seen it, since Friday.

**Why this example?** `C` and `D` share the lost note, and only for one of them does it matter.

### Brute force

Start with the answers written straight from the page. Go over all answers and add those that used one from the pile, until a round adds nothing. Do the same for the lost ones. Every round reads the whole trail, and a long chain needs many rounds.

### Optimal

Ask each answer once: does it have the source? Otherwise take the strongest word among the answers it used, with yes above unclear above no. Remember the word. Then walk through the lines once, keep the smallest moment for each person, and put those with doubt only into the second list.

## Writing The Solution

Read the input, call `who_saw`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l + all used IDs) per case and the extra space is O(l).

Common mistake: Sending the judge a clean list while lines are missing. An honest "we cannot say for Esha" is part of the answer.

**Follow the page through every answer, and say aloud where the trail breaks.**
