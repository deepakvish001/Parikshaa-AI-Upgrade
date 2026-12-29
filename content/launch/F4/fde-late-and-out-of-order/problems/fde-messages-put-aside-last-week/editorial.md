## Problem

**Bring the letters of a bad week into the records without undoing what happened since.**

```text
Input
1
{"letters": [{"id": "d1", "truck": "PB-10", "n": 5, "kind": "target", "value": -4, "tries": 1}, {"id": "d2", "truck": "PB-10", "n": 8, "kind": "opened", "value": 3, "tries": 1}, {"id": "d3", "truck": "HR-26", "n": 2, "kind": "target", "value": 4, "tries": 1}], "newest": {"PB-10": 7}, "fails": []}

Output
{"calls": {"HR-26": ["d3"], "PB-10": ["d2"]}, "left": [], "record": {"HR-26": {"opened": 0, "target": 4}, "PB-10": {"opened": 3, "target": null}}}
```

PB-10 got target number 7 while letter 5 lay aside. Writing 5 now would be a step back, so it is dropped. The openings of letter 8 were never counted, so they are.

## Understand The Problem

- A target is a state: only the newest is true. An opening is an event: each one happened.
- The order of the dead letter list is the order of failing, not of happening.
- When a letter fails again, later ones of that truck may depend on it. They wait; other trucks go on.

> **Note:** Before you replay for a customer, run it once without writing and show them the list: so many applied, so many out of date. They will find the odd one before the paneer does.

## Coming Up With The Solution

### Example 1: letters that a postman finds behind a cupboard

For one house he finds "we move in on the 3rd" and "bring 2 litres". Since then "we move in on the 9th" has arrived. The first is out of date and thrown away. The milk was never brought and still counts.

**Why this example?** Both papers are equally old, and yet they need different care.

### Brute force

Search the smallest number among the trucks that are not blocked, decide, cross it out, and search again. It is right but walks through the whole list for every letter.

### Optimal

Sort by `n` once and walk once. A set holds the trucks in which a letter has failed; their later letters go straight to the result. A target is compared with `desk.newest` at that very moment, since a letter just applied may have moved it.

## Writing The Solution

Read the input, call `replay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Pressing "replay all" in the order of the list. Old states win over new ones, and nobody sees it until the goods are spoiled.

**Replay events, but only the newest state, and always in the order of each truck.**
