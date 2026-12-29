## Problem

**From an access log, name everybody who saw a patient's reports, and everybody who was stopped.**

```text
Input
1
{"patient": "LP-88", "since": "2026-11-01 00:00", "until": "2026-11-04 23:59", "reports": [{"id": "R501", "patient": "LP-88", "centre": "Hubli", "made": "2026-11-02 17:40"}, {"id": "R502", "patient": "LP-88", "centre": "Hubli", "made": "2026-11-03 09:00"}, {"id": "R503", "patient": "LP-12", "centre": "Hubli", "made": "2026-11-03 09:05"}], "events": [{"at": "2026-11-03 11:20", "staff": "meera", "act": "open", "report": "R502"}, {"at": "2026-11-02 18:00", "staff": "meera", "act": "print", "report": "R501"}, {"at": "2026-11-03 10:00", "staff": "zubin", "act": "open", "report": "R503"}, {"at": "2026-11-03 10:02", "staff": "zubin", "act": "open", "report": "R502", "refused": true}, {"at": "2026-11-05 08:00", "staff": "b.das", "act": "open", "report": "R502"}]}

Output
{"readers": [{"first": "2026-11-02 18:00", "last": "2026-11-03 11:20", "reports": ["R501", "R502"], "times": 2, "who": "meera"}], "refused": ["zubin"]}
```

Meera has two events, on two reports. Zubin's first event is about another patient; his second was refused, so he saw nothing but is named. The event on the 5th is outside the time asked for.

## Understand The Problem

- `times` counts events, `reports` counts reports: one search can show two.
- An export is described by days, so the reports in it must be worked out.
- `by` names the real person.

> **Note:** This answer is only as good as the log. If exports are not written down at all, the honest reply to the owner says so.

## Coming Up With The Solution

### Example 1: two exports on one day

R502 is made at 09:00 on the 3rd. An export at 08:30 for the 1st to the 3rd does not hold it, although the day fits. An export at 21:00 for the 3rd does. Two events, one of them without R502.

**Why this example?** The file holds what existed when it was made, not what the days could hold today.

### Brute force

Make a row for every event and every report of the patient it showed, then collect the rows person by person. The rules are the same; it only reads the rows again for each person.

### Optimal

Keep the patient's reports aside. One small function turns any event into the set of those reports it showed. After that all events look alike: an empty set is skipped, a refused one adds a name, the rest update one entry for the person.

## Writing The Solution

Read the input, call `who_read`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e · r) per case and the extra space is O(r).

Common mistake: Searching the log for `open`. The list on a search screen shows name and result, and an export takes home a whole centre.

**Ask of each event what it showed, and to whom.**
