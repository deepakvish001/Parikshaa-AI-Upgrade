## Problem

**Play the railway from a recording, and show every call that Tuesday did not have.**

```text
Input
1
{"tape": [{"request": {"method": "GET", "path": "/free", "query": {"day": "tue"}, "body": null}, "answer": {"status": 200, "body": 5}}, {"request": {"method": "POST", "path": "/book", "query": {}, "body": {"to": "Barkuhi", "wagons": 58}}, "answer": {"status": 201, "body": "R-1"}}], "ignore": ["sent_at"], "calls": [{"method": "POST", "path": "/book", "query": {}, "body": {"sent_at": 9, "wagons": 58, "to": "Barkuhi"}}, {"method": "POST", "path": "/book", "query": {}, "body": {"wagons": 59, "to": "Barkuhi"}}]}

Output
{"answers": [{"body": "R-1", "status": 201}, {"status": 0, "why": "not on the tape"}], "unused": [0]}
```

In sample 1 one call matches although its keys stand in another order. The call with 59 wagons does not, and entry 0 stays unused.

## Understand The Problem

- "Same" is a rule about values, not about text: key order and time stamps are left out, types are not.
- Reading again is harmless, writing again is a second booking.
- `unused` finds calls that the new program forgot.

> **Note:** Take names, phone numbers and keys out of a recording before it goes into the repository.

## Coming Up With The Solution

### Example 1: one POST on the tape, and a program that sends it twice

The tape holds a POST for 58 wagons, answered with 201. The first call gets 201 and entry 0 is played. The second call has the same fingerprint, but no entry is waiting, and a POST does not repeat: status 0. `unused` is empty. So everything was asked for, and one call was too many.

**Why this example?** This is the mistake that costs the company a rake.

### Brute force

For each call walk along the tape and compare value by value, with the types. Take the first match that was not played. It is right, but every call reads the whole tape.

### Optimal

Make a fingerprint: drop the ignored keys everywhere, then write the rest as JSON with sorted keys. Keep a queue of positions under each fingerprint. A call takes the front of its queue. Store answers as text and parse them for each call, so nobody can change the tape.

## Writing The Solution

Make one `Tape`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b) per call for a body of size b and the extra space is O(e · b) for e entries.

Common mistake: Handing out the recorded dict itself. The test spoils its own tape, and fails or passes depending on the order of the calls.

**A good tape is strict about writes and generous about time stamps.**
