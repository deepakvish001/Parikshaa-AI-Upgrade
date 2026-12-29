## Problem

**Repair a value's type when its meaning is certain, and refuse it when it is not.**

```text
Input
1
{"types": {"nights": "integer", "room": "string", "breakfast": "boolean"}, "args": {"nights": "2", "room": 204, "breakfast": true}}

Output
{"args": {"breakfast": true, "nights": 2, "room": "204"}, "changed": ["nights", "room"], "refused": []}
```

The text `"2"` becomes a number and room 204 becomes a text. Breakfast was right and is left alone.

## Understand The Problem

- `changed` tells you how often the model needs help. If a field is always in it, make its description clearer.
- A refused field goes back to the model with a reason. It is never filled with a default without a word.
- Python's conversions answer another question: "can I make something of this?"

> **Note:** A phone number and a room number are texts, though they look like numbers. The type belongs to what the value means, not to how it looks.

## Coming Up With The Solution

### Example 1: a guest who asks for a cot and a quiet room

`cots` is `"1 "`, `quiet` is `"TRUE"`, `floor` is `"3rd"`. The first is digits and a space, so 1. The second is the word true, so yes. The third has letters, so `floor` is refused, although a person would read 3. Two fields are repaired, one goes back.

**Why this example?** It shows where the line is: a rule that a machine can state, not what a kind reader would understand.

### Brute force

Look at the JSON text of the value and compare it with the wanted form letter by letter. It is right, only longer than asking Python for the type.

### Optimal

Ask first for the exact type and keep the value if it fits. Otherwise try the few allowed forms: digits after taking off spaces, a decimal number equal to its whole part, an integer as text, the two words. No form fits: refuse.

## Writing The Solution

Read the input, call `repair_arguments`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) per case and the extra space is O(total length).

Common mistake: Calling `int(value)` in a `try`. It cuts 2.9 down to 2, takes `True` for 1 and `"1_000"` for a thousand, and no error is ever seen.

**Repair the form, never the meaning.**
