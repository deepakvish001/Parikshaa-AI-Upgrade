## Problem

**List what a visit added, removed and changed in the settings, zone by zone.**

```text
Input
1
{"before": {"common": {"fan": 2, "night_min": 16}, "zones": [{"id": "Z1", "heat": true, "water_at": [6, 18]}, {"id": "Z2", "heat": true}]}, "after": {"common": {"fan": 2, "night_min": 10}, "zones": [{"id": "Z1", "heat": true, "water_at": [7, 18]}, {"id": "Z2", "heat": true, "lamp": "red"}]}, "hidden": ["radio_password"]}

Output
[{"at": "Z1.water_at", "from": [6, 18], "to": [7, 18], "what": "changed"}, {"at": "Z2.lamp", "to": "red", "what": "added"}, {"at": "night_min", "from": 16, "to": 10, "what": "changed"}]
```

Three entries remain in sample 1. The one Mrs. Lakshmi needs is `night_min`, which went from 16 to 10.

## Understand The Problem

- `common` and each zone are the same kind of thing: a dict of settings. One function serves both.
- A whole zone gives one entry, so the report stays short.
- `hidden` works on the name of the setting, wherever it stands.

> **Note:** Such a report is often longer than one expects. Send the cold roses' line first and the full list below it.

## Coming Up With The Solution

### Example 1: a list of zones where only the order changed

Before: Z1 with 20, Z2 with 22. After: Z2 with 22, Z1 with 20. By place, both zones changed their heat and even their name. By id nothing changed, and the answer is `[]`.

**Why this example?** That is exactly what made the plain text comparison red.

### Brute force

Write each setting as a path with its value as JSON text, and compare two flat dicts. JSON text keeps `1` and `true` apart for free. Looking the ids up in lists costs a walk for each zone.

### Optimal

Make a dict from id to zone for both sides. Compare `common`, then each zone that both have, with the same small function; report the other ids whole. Every setting is looked at once.

## Writing The Solution

Read the input, call `what_changed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for s settings on both sides and the extra space is O(s).

Common mistake: Trusting `==` and `get`. In Python `1 == True` holds, and `get` gives `None` both for a missing setting and for one that is `null`.

**Compare by identity, and let "not there", `null`, `0` and `false` be four different things.**
