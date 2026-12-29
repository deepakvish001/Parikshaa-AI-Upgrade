## Problem

**Charge every call, however deep, to the button that a pupil pressed.**

```text
Input
1
{"calls": [{"id": 3, "parent": 1, "cost": 40}, {"id": 1, "button": "photo", "cost": 90}, {"id": 2, "button": "hint", "cost": 60}, {"id": 4, "button": "hint", "cost": 45}, {"id": 5, "parent": 4, "cost": 20}]}

Output
[{"button": "photo", "cost": 130, "per_press": 130, "presses": 1}, {"button": "hint", "cost": 125, "per_press": 63, "presses": 2}]
```

Call 3 has no name of its own, but it was started by `photo`. With it `photo` costs 130 and passes `hint`, which costs 125 in two presses.

## Understand The Problem

- The name on an inner call says what it does, not who caused it.
- Parents can stand later in the log, so the log is read once before any walk.
- `unknown` is shown and not hidden: a large one means that the log needs repair first.

> **Note:** The better cure is in the helper itself: give each press an ID and pass it on to every inner call. Then nobody has to walk.

## Coming Up With The Solution

### Example 1: a photo that needed a second look

`photo` costs 10 and starts a reading call of 50, which starts a safety check of 5. The check walks up two steps, the reading one step, and `photo` costs 65 for one press.

**Why this example?** Most of the money sits one step below the button, where the list by name does not show it.

### Brute force

Start at every press and collect the calls below it layer by layer, reading the whole log for each layer. It is right, but a chain of 3000 calls reads the log 3000 times.

### Optimal

Put the calls into a dict by ID. From each call walk up until you meet a call whose button is known, a press, or a hole in the log. Write the result down for every call on the path, so that no step is walked twice. Then add up and sort.

## Writing The Solution

Read the input, call `spend_by_button`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Using the call's own name when it has one. The report looks complete, and it sends the team to repair a button that does not exist.

**Follow the money up to the person who pressed.**
