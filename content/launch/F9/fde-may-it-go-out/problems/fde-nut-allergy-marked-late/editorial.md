## Problem

**Play one evening and take a dangerous version out without losing a complaint.**

```text
Input
1
{"events": [{"do": "came", "id": "M-1", "to": "new"}, {"do": "came", "id": "M-2", "to": "old"}, {"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}, {"do": "danger", "id": "M-1"}, {"do": "came", "id": "M-3", "to": "new"}, {"do": "sorted", "id": "M-1", "by": "old", "kind": "unsafe_food"}], "limit": 1}

Output
{"given_again": ["M-1"], "open": {"M-1": ["old", "unsafe_food"], "M-2": ["old", null], "M-3": ["old", null]}, "stopped_at": 4, "to_check": []}
```

The first report is enough to stop version 2 at event 4. M-1 loses its wrong kind and is sorted anew, and M-3 never reaches version 2.

## Understand The Problem

- A complaint has three facts: the version that has it, its kind, and whether it is closed.
- `reported` holds complaints, not reports; two calls about one message are one mistake.
- A closed complaint with a kind from version 2 may have been answered wrongly, so a person must see it.

> **Note:** Try the red button on a quiet morning before you need it. A way back that nobody has ever walked is only a hope.

## Coming Up With The Solution

### Example 1: a late answer

M-5 waits for version 2 when the stop comes, so it is given to the old version. Ten seconds later version 2 answers `late`. M-5 is with the old version now, `by` says new, and the answer is dropped. Then the old one answers `cold`, and that counts.

**Why this example?** Version 2 is stopped, but what it had begun still arrives.

### Brute force

Find the stopping event first, and then tell the story of each complaint alone by reading all events. With 2000 events and 700 complaints that is more than a million looks; it is slow, but easy to trust.

### Optimal

Keep a record for each complaint in a dict and change it event by event. An answer counts only for an open, waiting complaint of the same version. When the set of reported complaints reaches the limit, walk once over the dict: open ones of version 2 change hands, closed ones with a kind are written down.

## Writing The Solution

Read the input, call `evening`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) per case and the extra space is O(e).

Common mistake: Changing only the switch for new complaints. Those that wait for version 2 then wait for ever, and nobody notices before the morning.

**Going back means the switch and the work under way.**
