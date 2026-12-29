## Problem

**Find the last complete JSON object with the key `kind` in a text that also holds other things.**

```text
Input
2
{"reply": "Sure! Here is the request:\n```json\n{\"kind\": \"hotel\", \"to\": \"Goa\", \"stay\": {\"nights\": 3}}\n```"}
{"reply": "I am sorry, I could not find a trip in this message."}

Output
{"kind": "hotel", "stay": {"nights": 3}, "to": "Goa"}
null
```

The fence and the greeting are only text. The object between them is complete and has `kind`. The second reply has no bracket, so nothing is found.

## Understand The Problem

- The reply is a text, not JSON. Only a part of it may be JSON.
- `kind` proves that an object is a booking request.
- A correction comes after the draft, so the last one counts.

> **Note:** Many model APIs can be told to give JSON only. Use that too, but keep this reader: old prompts, other models and cut replies still come.

## Coming Up With The Solution

### Example 1: a reply with a placeholder and a log line

In `Hi {name}: {"kind": "bus"} {"tokens": 9}` the first bracket gives no JSON, so move one character. The second gives a bus request: remember it and jump behind it. The third is an object without `kind`: jump behind it as well. The answer is the bus.

**Why this example?** It has all three things a bracket can be: plain text, the request, and some other object.

### Brute force

For each opening bracket, try every closing bracket after it. It is right, but a reply of 4000 characters with many brackets is read again and again.

### Optimal

The decoder already knows where a value ends, because it reads strings and inner objects properly. Give it a position. When it works you get the object and its end, and the walk goes on from there. When it fails, only that one bracket is text.

## Writing The Solution

Read the input, call `find_request`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a usual reply and the extra space is O(n).

Common mistake: Counting brackets by hand. The note `gate }` closes your count too early, because that bracket is inside a string.

**Let the JSON reader decide where JSON begins and ends, and never a pattern for brackets.**
