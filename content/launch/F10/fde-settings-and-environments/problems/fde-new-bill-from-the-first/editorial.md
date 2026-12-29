## Problem

**Say whether the flag is on for this hospital at this minute, and when it changes next.**

```text
Input
2
{"flag": {"force": {}, "only": null, "from": "2026-04-01", "own_from": {}, "until": null}, "hospital": {"name": "Accra", "offset": 0}, "now": "2026-03-31 23:59"}
{"flag": {"force": {"Accra": true}, "only": null, "from": "2026-04-01", "own_from": {}, "until": null}, "hospital": {"name": "Accra", "offset": 0}, "now": "2026-03-31 23:59"}

Output
{"next": "2026-04-01 00:00", "on": false}
{"next": null, "on": true}
```

One minute before the first day the flag is off, and the change is announced for 00:00. Where it was forced, no change is coming.

## Understand The Problem

- `until` is a day on which the flag is still on.
- `own_from` replaces `from` for one hospital, also with `null`.
- `next` lets the helpdesk say "tonight at half past six UTC" and not "soon".

> **Note:** Offsets that jump with summer time need a real zone name in place of a number.

## Coming Up With The Solution

### Example 1: a flag for one day, 3 May, in Muscat

The offset is 240. The day begins at 20:00 UTC on 2 May and ends at 20:00 UTC on 3 May. At 19:59 on the 2nd the flag is off with `next` 20:00. At 20:00 it is on, and `next` is 20:00 on the 3rd.

**Why this example?** One day has two midnights, and both lie in the evening before for UTC.

### Brute force

Take the hospital's date for `now` and compare the dates as text, then walk from midnight to midnight until the answer changes. This is right, but it takes a step for each day.

### Optimal

Give the early answers first: forced, not meant, not decided. Then make two moments in UTC, the start and the midnight after the last day. If the end does not lie after the start, the flag is never on. Otherwise compare `now` with both.

## Writing The Solution

Read the input, call `flag_state`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: Treating `until` as the moment of its own midnight. The hospital then loses its last day, and nobody notices until a bill is refused.

**Store the day as the customer says it, and compare moments.**
