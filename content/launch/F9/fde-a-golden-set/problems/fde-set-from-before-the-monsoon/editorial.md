## Problem

**Find the test questions whose answers can no longer be trusted, and the kinds of calls that the remaining ones hardly cover.**

```text
Input
1
{"today": "2026-09-10", "golden": [{"id": "G1", "kind": "pest", "checked": "2026-04-12", "notes": ["N1"]}, {"id": "G2", "kind": "pest", "checked": "2026-04-12", "notes": ["N2", "N3"]}, {"id": "G3", "kind": "water", "checked": "2026-04-20", "notes": ["N3"]}, {"id": "G4", "kind": "pest", "checked": "2026-04-20", "notes": ["N4"]}], "notes": [{"note": "N2", "on": "2026-06-01", "what": "changed"}, {"note": "N1", "on": "2026-07-15", "what": "withdrawn"}], "calls": {"pest": 30, "water": 30, "disease": 40}}

Output
{"recheck": ["G2"], "retire": ["G1"], "thin": ["disease"]}
```

N1 was withdrawn, so G1 goes. N2 changed in June after the check in April, so G2 is looked at again. The two good questions are pest and water, and disease with 40 percent of the calls has none.

## Understand The Problem

- `checked` belongs to a question and `on` to a note; their order in time decides.
- An announced entry is no reason to act yet, but it is a date for the calendar.
- `thin` is about the good questions only, because the others are out until somebody works on them.

> **Note:** Run this every month. When a question is checked again, only its day changes, and it is good without a new id.

## Coming Up With The Solution

### Example 1: a set with one weather question among eight good ones

Weather has 12.5 percent of the good questions. In the rains it has 40 percent of the calls, and half of that is 20, so it is thin. In April it had 20 percent of the calls, half is 10, and it was fine.

**Why this example?** The set did not change at all, only the world did.

### Brute force

For every question read the whole list of note entries again. With 1000 questions, 4 notes each and 1000 entries, that is four million looks for one case.

### Optimal

Go through the entries once in their order and let the later entry replace the earlier one, leaving out those after today. That last entry answers both questions: is the note withdrawn, and did anything happen since the check. Count the good questions by kind and compare the shares by multiplying out, so that nothing is rounded.

## Writing The Solution

Read the input, call `look_over`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g + e) per case and the extra space is O(g + e).

Common mistake: Counting the stale questions as cover. Water then looks well tested, although not one of its answers is right any more.

**A test set is a product too: it needs a day on which it was last checked.**
