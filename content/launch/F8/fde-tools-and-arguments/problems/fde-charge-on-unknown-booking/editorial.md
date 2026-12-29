## Problem

**Find the IDs in a call for which the chat has no source.**

```text
Input
1
{"history": [{"from": "guest", "text": "Please put the dinner on my room"}, {"from": "tool", "ok": true, "data": {"booking_id": "BK-1187", "guest": "Asha"}}], "args": {"booking_id": "BK-2043", "amount": 45000}}

Output
[{"field": "booking_id", "seen": ["BK-1187"], "value": "BK-2043"}]
```

The chat holds one booking, `BK-1187`. The model wrote `BK-2043`, so that ID is returned with the one that was seen.

## Understand The Problem

- "Seen" is weaker than "allowed". Whether this guest may touch the booking is a second check, in the tool.
- The field name matters: 204 may be a room, a bill and a booking on the same day.
- A failed answer repeats the question. Taking it as a source makes every guess good at the second try.

> **Note:** The list in `seen` turns a refusal into a way out. Very often the right ID was there and the model had only copied it badly.

## Coming Up With The Solution

### Example 1: a guest with two bookings

A tool gave the bookings `BK-5` and `BK-6`. The guest writes "the second one". The model calls with `BK-7`. No good answer has it and the guest did not write it, so it is returned with `BK-5` and `BK-6`, and the model takes the second.

**Why this example?** It is the usual way to go wrong: near the right ID, and still another person's.

### Brute force

For every ID go through the whole chat once more and unpack each answer. It is right, and does the same reading for each argument.

### Optimal

Read the chat once. A helper that calls itself collects the texts under each field name from good answers. The guest's texts are cut into whole words in small letters. Then each `_id` argument needs two lookups.

## Writing The Solution

Read the input, call `unseen_ids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size of the chat + number of arguments) and the extra space is O(size of the chat).

Common mistake: Writing the chat as one long text and searching the ID in it. That finds `BK-204` in `BK-2043`, in failed answers and in the model's own calls.

**Do not ask whether an ID exists, ask who showed it to the model.**
