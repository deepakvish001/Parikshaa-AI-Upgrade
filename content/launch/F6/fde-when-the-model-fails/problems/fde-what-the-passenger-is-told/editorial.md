## Problem

**Turn a list of events into lines that claim no more than the events prove.**

```text
Input
2
{"now": 500, "events": [{"kind": "answer", "from": "saved", "saved_at": 475}, {"kind": "action", "name": "open a claim", "result": "ok", "ref": "H-204"}, {"kind": "action", "name": "send the bag to your hotel", "result": "no_reply"}]}
{"now": 90, "events": [{"kind": "action", "name": "call you at 9:00", "result": "failed"}]}

Output
["This answer was saved 25 minutes ago. It may have changed.", "Done: open a claim. Reference H-204.", "Not sure: send the bag to your hotel. A person will check."]
["I could not answer your question.", "Not done: call you at 9:00. Please call the bag desk."]
```

Case 1 has one proven action and one that nobody knows about. Case 2 has no answer, and that is said first.

## Understand The Problem

- `no_reply` is not a failure. The work may have been done, and only the reply was lost.
- One `ok` is proof, whatever came after it.
- Silence about an old answer is also a lie, so its age is told.

> **Note:** Show the wording to the customer's desk before you build it. These people get the calls when a line is not clear.

## Coming Up With The Solution

### Example 1: a sitar case on its way to Jorhat

The action "open a claim" has the results failed, no_reply, failed. There is no `ok`. There is one `no_reply`, so the line is "Not sure". If another try were `ok` with the reference H-9, the line would be "Done" with H-9.

**Why this example?** It shows that the results have an order of strength: ok, then no_reply, then failed. Time plays no part.

### Brute force

Read all events again for each action. It is right too, but the rule about strength is hidden in the loop.

### Optimal

Go through the events once. Keep the last answer event, and put each action's tries into a list under its name; a dict remembers which name came first. Then write the line about the answer, and for each action ask for an `ok`, then for a `no_reply`, and only then say "Not done".

## Writing The Solution

Read the input, call `honest_note`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Looking only at the last try. After a timeout, the second try often fails just because the first one worked.

**Say what you know, say what you do not know, and never mix the two.**
