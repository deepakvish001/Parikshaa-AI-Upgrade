## Problem

**Give every pickup one key that all its repeats share and no other pickup has.**

```text
Input
1
[{"shop": "S1", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:01:07"}, {"shop": "S1", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:01:39"}, {"shop": "S1", "order": "A-17", "parcel": 2, "round": 1, "sent_at": "20:02:10"}, {"shop": "S2", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:05:00"}]

Output
[1, 1, 2, 3]
```

The two requests for parcel 1 differ only in `sent_at`, so they get the same key and booking 1. Parcel 2 and shop `S2` get keys of their own.

## Understand The Problem

- The key describes what the shop wants, not the message that asks for it.
- `round` is how the clerk says "yes, once more, on purpose".
- A longer order must not simply be cut to 64 characters, or two orders become one.

> **Note:** Do not use Python's own `hash` for text: its result changes with every start of the program, and after a restart the repeat would carry a new key.

## Coming Up With The Solution

### Example 1: two customers who look alike

Shop `K` with order `3-1` and shop `K-3` with order `1`, joined by a dash, both give `K-3-1-1-1`. As lists, `["K", "3-1", 1, 1]` and `["K-3", "1", 1, 1]` stay different.

**Why this example?** Such a pair is rare, and then one of the two parcels is left standing without any error message.

### Brute force

Compare each new request field by field with everything booked today. It is right but needs the whole list at the caller, and with 300 requests a day it does up to 45000 comparisons. The courier only wants one short text.

### Optimal

Take the spaces out of `order` and use capital letters. Fill in 1 for a missing `parcel` and `round`. Write the four parts as a JSON list, which marks the borders, and return its SHA-256 as hexadecimal text: always 64 allowed characters.

## Writing The Solution

Read the input, call `booking_key`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the request) and the extra space is O(length of the request).

Common mistake: Making the key when the message is sent. It must exist before the first try and stay the same for all of them.

**Same wish, same key; new wish, new key.**
