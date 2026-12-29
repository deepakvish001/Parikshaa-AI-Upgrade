## Problem

**Fill the named places of a prompt, or say which ones cannot be filled.**

```text
Input
2
{"template": "Write to {guest_name} about the {event} on {date}.", "values": {"guest_name": "Meenakshi Iyer", "event": "sangeet", "date": "12 February", "hall": "Lotus Lawn"}}
{"template": "Write to {guest_name}: the hall is booked for {date}. Repeat {date} once.", "values": {"guest_name": "Harpreet Gill", "date": null}}

Output
{"missing": [], "text": "Write to Meenakshi Iyer about the sangeet on 12 February."}
{"missing": ["date"], "text": null}
```

Case 1 has a value for each of its three places. In case 2 the date is there but empty, so nothing may be sent.

## Understand The Problem

- A place has only small letters and `_` between its brackets.
- `0` is a value; `None` and a text of spaces are not.
- The names come in the order of the template, not of the booking.

> **Note:** The caller decides what happens next. Mostly the letter waits in a list for the office.

## Coming Up With The Solution

### Example 1: a letter with a surprise in it

The template is `Dear {guest_name}, {event}`, and the family wrote its name as `{event}`. In one pass the first place becomes `{event}` and the second one `reception`. If you fill name after name, the family's text is filled too, and the letter says `Dear reception`.

**Why this example?** It shows that text from outside must never be read as a part of your template.

### Brute force

Walk over the characters and collect the output by hand. It is right, but you write the reading of a place yourself.

### Optimal

Let one pattern find the places. Go over them once and note each name without a value. If the list is empty, replace all places in one pass over the template, so that a value is never read again. The work grows with the length of the text.

## Writing The Solution

Read the input, call `fill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Writing `if not value`. It treats an advance of 0 like a missing one and stops a good letter.

**A prompt with a hole must stop in your program, because the model will not stop.**
