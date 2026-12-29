## Problem

**Find the first rule that fits the bag and fill its sentence.**

```text
Input
1
{"rules": [{"name": "found", "when": {"status": "found"}, "say": "Your bag {tag} is at {city}."}, {"name": "moving", "when": {"status": ["loaded", "in_transit"]}, "say": "Your bag {tag} is on its way."}, {"name": "desk", "when": {}, "say": "Please show your tag at the bag desk."}], "bags": [{"status": "found", "tag": "XK4471", "city": "Pune"}, {"status": "in_transit", "tag": "XK0090", "city": "Leh"}, {"status": "missing", "tag": "XK0112"}]}

Output
[{"rule": "found", "text": "Your bag XK4471 is at Pune."}, {"rule": "moving", "text": "Your bag XK0090 is on its way."}, {"rule": "desk", "text": "Please show your tag at the bag desk."}]
```

`found` and `moving` fit by status. The third bag is `missing`, which no rule mentions, so `desk` speaks.

## Understand The Problem

- A rule has two tests: its conditions, and its places.
- Missing and `None` are the same thing, and `0` is something else.
- The order of the sheet is part of the customer's wish.

> **Note:** Log the rule's name. After the next outage Farida can see which sentence passengers got most, and write a better one.

## Coming Up With The Solution

### Example 1: a bag that was found, but nobody typed where

The sheet says `found` → "It is at {city}", then `found` → "We have it, wait for our call", then the desk. For a bag with the status `found` and no city, the first rule's condition holds, but its place is empty. The second rule holds and has no places, so it answers.

**Why this example?** It shows how the customer writes a careful sentence under the full one, and the sheet needs no extra condition for it.

### Brute force

Remove the empty fields from the bag, fill every sentence that can be filled, and take the first that also holds its conditions.

### Optimal

Walk down the rules. `bag.get(field)` gives `None` for both kinds of nothing, so one comparison serves a value and `None`; a list needs `in`. Then list the places and ask each for a value that `is not None`. Fill with a single `re.sub`, so that text from a value is never read as a place.

## Writing The Solution

Read the input, call `rule_answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · s) per bag and the extra space is O(s).

Common mistake: Filling first and hoping. "Your bag is at None" is worse than a plain "Please come to the desk".

**The last step may be simple, but it must never be wrong.**
