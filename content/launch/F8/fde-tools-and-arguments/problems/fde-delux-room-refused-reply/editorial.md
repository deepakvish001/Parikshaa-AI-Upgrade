## Problem

**Turn each way a tool can end into a reply that tells the model its next step.**

```text
Input
1
{"args": {"room_type": "delux", "nights": 2}, "tool": {"bad": ["room_type", ["single", "twin", "deluxe"]]}}

Output
{"log": [], "reply": {"message": "room_type was \"delux\". Use one of: single, twin, deluxe.", "next": "fix", "ok": false}, "runs": 1}
```

`room_type` was sent as `"delux"`. The reply repeats that value and lists the three room types, with `next` as `fix`.

## Understand The Problem

- Three failures need three steps: change the call, repeat the call, stop calling.
- The wrong value is shown as JSON because that is the form in which the model wrote it.
- "and 2 more" is honest. Without it the model tells the guest that there are only five slots.

> **Note:** Keep the list short on purpose. A reply with 300 room numbers costs money at every later step of the chat.

## Coming Up With The Solution

### Example 1: a guest who wants a table for dinner

The tool raises `BadInput` for `time`, with the allowed texts `19:00` and `20:00`, and `args` has `time` as null. The field is there, so the reply says "time was null. Use one of: 19:00, 20:00." The model now asks the guest which of the two suits.

**Why this example?** It shows the difference between a field that is null and one that never came.

### Brute force

Read the description of the tool and choose the reply from it. That works on paper, but a real tool tells you only by returning or raising.

### Optimal

Put the call in one `try`. Catch `BadInput` and build the two sentences, catch `Busy`, and last catch every other exception, whose text goes to the log. The general part must stand after the special ones, or it takes their errors too.

## Writing The Solution

Read the input, call `run_for_model`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size of the case) and the extra space is O(size of the case).

Common mistake: Sending `str(error)` to the model because it is easy. It helps the model little, and names of servers and tables end up in front of a guest.

**An error for a model says what was wrong, what is allowed and what to do now.**
