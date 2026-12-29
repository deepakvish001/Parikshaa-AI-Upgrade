## Problem

**Decide what of the search and of the old chat may still go to the model for this person.**

```text
Input
1
{"chat": {"person": "kavita", "login_groups": ["@tax"], "turns": [{"n": 1, "sources": ["F-3"]}, {"n": 2, "sources": []}, {"n": 3, "sources": ["F-3", "F-8"]}]}, "now": "2026-03-02T15:40", "members": [{"person": "kavita", "group": "@tax", "from": "2025-06-01T09:00", "to": null}, {"person": "kavita", "group": "@appeals", "from": "2025-06-01T09:00", "to": "2026-02-27T18:00"}, {"person": "rohan", "group": "@appeals", "from": "2025-06-01T09:00", "to": null}], "files": {"F-3": ["@tax"], "F-8": ["@appeals"], "F-9": ["@appeals", "kavita"]}, "found": ["F-8", "F-9", "F-3"]}

Output
{"files": ["F-9", "F-3"], "history": [1, 2]}
```

Kavita's row for the appeals team ended on 27 February. `F-8` is closed to her now, so it is not sent, and turn 3, which used it, ends the history. `F-9` is open through her own name.

## Understand The Problem

- `login_groups` tells how things were, not how they are.
- `to` is the first moment outside the group.
- What the model once wrote is a copy of its sources.

> **Note:** The person has read the old answers already, and nobody can take that back. The point is that the helper must not go on telling and explaining them.

## Coming Up With The Solution

### Example 1: a nurse who changes wards in the middle of a shift

Her row for ward A ends at `14:00`, the one for ward B begins at `14:00`. At `13:59` she sees A only, at `14:00` B only. A chat whose turn 1 is from B and turn 2 from A keeps only turn 1 at `14:00`.

**Why this example?** One minute changes both lists, and no moment belongs to both wards.

### Brute force

Search the staff list again for every source of every turn, and try each length of the history to find the longest clean one. The answer is right, but the same rows are read hundreds of times.

### Optimal

Go once through the staff list and collect the groups whose row covers `now`, together with the person's own name. Then a file is open when its readers share a name with that set. Filter `found` with it, and walk through the turns until the first source that fails.

## Writing The Solution

Read the input, call `context`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(members + readers of the files looked at) per case and the extra space is O(groups of the person).

Common mistake: Taking only the closed turns out and keeping the later ones. The answer to "and what did they say to that?" has harmless sources and still names the offer.

**Rights belong to the moment of the question, for new files and for old words alike.**
