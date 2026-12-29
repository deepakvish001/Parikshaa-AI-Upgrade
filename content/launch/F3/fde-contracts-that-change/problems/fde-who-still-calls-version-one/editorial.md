## Problem

**Find who still uses each old version, whom to phone first, and which versions can be closed today.**

```text
Input
1
{"today": "2027-04-10", "sunsets": {"v1": "2027-04-30", "v2": "2027-03-31"}, "log": [{"day": "2027-04-09", "caller": "yard-screen", "version": "v1", "calls": 40}, {"day": "2027-04-10", "caller": "yard-screen", "version": "v1", "calls": 35}, {"day": "2027-01-04", "caller": "asha-cement", "version": "v2", "calls": 9}, {"day": "2027-01-05", "caller": "asha-cement", "version": "v2", "calls": 9}]}

Output
{"close": ["v2"], "phone": [{"caller": "yard-screen", "calls": 75, "days_left": 20, "version": "v1"}]}
```

In sample 1 the daily caller of `v2` has been silent for three months and the date is over, so `v2` closes. `v1` still has a caller.

## Understand The Problem

- Silence means nothing by itself; it is compared with the caller's own longest gap.
- One caller on two versions makes two pairs. Using the new version does not prove that the old one is dead.
- `close` needs both: the date is over, and nobody calls.

> **Note:** Many teams also shut an old version for one hour as a test. Those who were missed will phone by themselves.

## Coming Up With The Solution

### Example 1: a caller that comes every ten days

The call days are 1, 11 and 21 March. The gaps are 10 and 10, so up to 20 days of silence are normal. On 10 April the silence is 20: it still calls. On 11 April it is 21: it has stopped.

**Why this example?** With one fixed limit of 7 days this caller would have been gone after each call.

### Brute force

Draw a calendar for every pair and walk over it day by day, counting empty boxes. The rule is easy to see there, but most boxes are empty.

### Optimal

Group the lines by pair and day, which also joins the lines of several servers. Sort the days of each pair. Neighbours give the gaps, the last one gives the silence, and one pass gives the calls of 30 days. The versions of the phone list are those that must stay open.

## Writing The Solution

Read the input, call `closing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l log l) for l lines and the extra space is O(l).

Common mistake: Closing on the date. The date is a promise to the customers; the log tells whether it was heard.

**Measure silence by the caller's own habit, and close only what is truly quiet.**
