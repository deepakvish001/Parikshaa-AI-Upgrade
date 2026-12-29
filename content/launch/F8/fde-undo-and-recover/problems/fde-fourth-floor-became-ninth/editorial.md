## Problem

**Save a decision only while the facts behind it still hold.**

```text
Input
1
{"order": "R-90", "record": {"version": 3, "fields": {"floor": 1, "lift": "yes", "phone": "ends 41"}}, "seen": {"floor": 1}, "change": {"helpers": 2}, "edits": [{"after": 1, "set": {"phone": "ends 77"}}]}

Output
{"answer": {"now": {}, "result": "saved"}, "fields": {"floor": 1, "helpers": 2, "lift": "yes", "phone": "ends 77"}, "gets": 2, "saves": [3, 4]}
```

Only the phone is new, so the decision is still good, and the second save works. In sample 2 the agent writes nothing about the floor, but its two helpers depend on it.

## Understand The Problem

- `seen` is what the decision used, `change` is what it writes. Both are needed.
- The version closes the small gap between looking and saving.
- "Already there" is a success. It happens after every restart.

> **Note:** The answer `look again` goes back to the model with the new values. It is an ordinary turn of the agent and no failure.

## Coming Up With The Solution

### Example 1: moving a pickup to another day

Seen is slot Tuesday, version 5. The first look finds Tuesday, but the save is refused. The second look finds slot Friday in version 6: return `look again` with Friday. No second save.

**Why this example?** The refusal alone does not say what has changed. Only the new look does.

### Brute force

Write down the record after every edit and decide on paper where it ends. It needs all edits in advance, which nobody has at work.

### Optimal

Up to three turns of the same four steps: get, already, compare, save. Every turn uses the newest record for all of them. A `False` only means "take another turn", and after the third the caller hears `busy`.

## Writing The Solution

Read the input, call `save_change`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per look and the extra space is O(f).

Common mistake: Fetching the newest version after a refusal and saving again without comparing. The version is right then, and the decision is still about the fourth floor.

**Compare what you relied on, not only what you write.**
