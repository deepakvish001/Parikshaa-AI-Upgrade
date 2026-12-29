## Problem

**Order a plan so that what cannot be taken back is done only when nothing else is left to try.**

```text
Input
2
[{"name": "count_chairs", "undo": "forget_count", "needs": []}, {"name": "book_van", "undo": "cancel_van", "needs": ["count_chairs"]}, {"name": "pay_deposit", "undo": null, "needs": ["count_chairs", "book_van"]}]
[{"name": "book_van", "undo": "cancel_van", "needs": ["book_lift"]}, {"name": "book_lift", "undo": "cancel_lift", "needs": []}]

Output
{"order": ["count_chairs", "book_van", "pay_deposit"], "stuck": [], "watch": []}
{"order": ["book_lift", "book_van"], "stuck": [], "watch": []}
```

In case 1 the payment is the last step anyway, so `watch` is empty. In sample 2 the model wrote it second. There it moves behind the van, because a van may be refused and a payment may not come back.

## Understand The Problem

- `needs` are hard. The new order must respect them.
- After every choice the set of ready steps is a new one.
- `watch` is short in a good plan. A long list tells you to talk to the customer about the process.

> **Note:** The plan comes from a model, so check it like any other input: circles and unknown names stop it before the first call.

## Coming Up With The Solution

### Example 1: a bed that is replaced

Ready are "scrap the old bed" (no undo) and "hold the new bed". The hold goes first. It makes "book the van" ready, which has an undo, so it goes next. Only then is the old bed scrapped.

**Why this example?** The van was not ready at the start, and still it goes before a step that was.

### Brute force

Work out the steps that can never run. For the rest, sort the ready ones before each choice by "has no undo" and place. It is right and does much sorting again.

### Optimal

Loop: collect the ready steps, take the first with an undo, else the first without. Remember the place of the first step without an undo: everything behind it is `watch`. If nothing is ready while steps are left, those are `stuck`.

## Writing The Solution

Read the input, call `safe_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s²) per case and the extra space is O(s).

Common mistake: Sorting the plan in rounds. The payment is then the last of round 1, but the van that becomes ready in round 2 comes after it.

**First everything that can fail and be taken back, then the step that cannot.**
