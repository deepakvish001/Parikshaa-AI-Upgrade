## Problem

**Collect a long list from answers that are cut, without half records, repeats or an endless loop.**

```text
Input
1
{"travellers": [{"ref": "T1", "name": "Om Prakash Iyer"}, {"ref": "T2", "name": "Asha Rao"}, {"ref": "T3", "name": "Dev"}], "room": 85, "style": "spaced", "repeats": 0, "before": {}, "after": {}}

Output
{"answer": {"complete": true, "travellers": [{"name": "Om Prakash Iyer", "ref": "T1"}, {"name": "Asha Rao", "ref": "T2"}, {"name": "Dev", "ref": "T3"}]}, "calls": [0, 1]}
```

The first reply holds one whole traveller and a piece of the next. The second call says that T1 is there, and T2 comes again from its beginning.

## Understand The Problem

- `cut` tells that something is missing, not what.
- A traveller is safe when its own closing bracket is there.
- `complete` is part of the answer: the agent must know that names are missing.

> **Note:** You can also ask for ten travellers at a time. That makes cuts rare, but the limit is counted in tokens and not in names, so keep this code.

## Coming Up With The Solution

### Example 1: a list whose second entry has a meal

The text is `{"travellers":[{"ref":"A"},{"ref":"B","meal":{"kind":"veg"}`. The reader takes A, skips the comma and begins at B. The inner meal is closed, but B is not, so reading fails and the walk stops. The next call sends `["A"]`.

**Why this example?** The last bracket of the text closes something, but not the traveller.

### Brute force

Go back from the end to each closing bracket, add the two that are missing, and try to read the whole text. It finds the same travellers, but it reads a long text again for every bracket.

### Optimal

Find the start of the list. From there let the decoder read one object at a time; it returns the object and the place behind it. The first failure is the cut. Around it, one loop of calls with a dict by `ref`: it drops repeats, keeps the order, and its size tells whether anything new came.

## Writing The Solution

Read the input, call `whole_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · s) per case, k calls and s characters in a reply and the extra space is O(s).

Common mistake: Closing whatever is open. The result can be read, and "Asha" gets a seat without a surname and without her allergy.

**What was cut is not wrong but missing, so ask for it.**
