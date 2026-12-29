## Problem

**Give every check of the list an honest state, say whether the hospital may open, and what to mend first.**

```text
Input
1
{"checks": [{"name": "database", "needs": [], "fresh_days": 7, "may_waive": false}, {"name": "sign_in", "needs": ["database"], "fresh_days": 7, "may_waive": false}, {"name": "sms", "needs": [], "fresh_days": 30, "may_waive": true}], "results": [{"check": "database", "day": "2026-06-01", "passed": true}], "waivers": [{"check": "sms", "until": "2026-06-30"}], "day": "2026-06-08"}

Output
{"first": ["sign_in"], "go": false, "states": {"database": "passed", "sign_in": "not_done", "sms": "waived"}}
```

The database is 7 days old with 7 allowed, `sms` has a waiver that holds, and `sign_in` has no result, so it is the one thing to do.

## Understand The Problem

- Only the latest result speaks; an earlier pass is history.
- `waiting` comes before everything, because a pass on top of something broken proves nothing.
- `first` puts the check that frees the most others on top.

> **Note:** In the meeting, read `first` aloud and not the percentage of green rows.

## Coming Up With The Solution

### Example 1: a small opening with three checks

`network` failed, `lab_link` needs it and passed last week, `reports` needs `lab_link`. `network` stays `failed`, `lab_link` is `waiting` in spite of its pass, and so is `reports`. `network` holds up two, so it stands first.

**Why this example?** The middle check had a pass and still counts for nothing.

### Brute force

Work out each check alone, then go over the list again and again and turn checks into `waiting` until a round changes nothing. That needs up to as many rounds as there are checks.

### Optimal

Keep the latest result of each check, then settle a check only after those that it needs, and remember each answer. The set of all that a check needs grows on the same way, and the sets give the counts for `first`.

## Writing The Solution

Read the input, call `go_live`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c * e + r + w) per opening, e the entries in all needs and the extra space is O(c^2).

Common mistake: Filling the list from top to bottom. A check may need one that stands further down, and its state is not known yet.

**Green in a sheet is a claim with a date; ask for the date.**
