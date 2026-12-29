## Problem

**Tell the family for each part of the trip what is really booked, held, failed or not begun.**

```text
Input
1
{"parts": ["Bus to Kaza", "Jeep to Chandratal", "Camp"], "trace": [{"from": "tool", "part": "Bus to Kaza", "did": "book", "ok": true, "ref": "B-31"}, {"from": "tool", "part": "Jeep to Chandratal", "did": "search", "ok": true}, {"from": "model", "text": "Now I will book the jeep to Chandratal."}]}

Output
["I could not finish this plan. 1 of 3 parts are booked.", "Bus to Kaza: booked, reference B-31.", "Jeep to Chandratal: only looked at, not booked.", "Camp: not started."]
```

The bus has a good booking. The jeep has only a search, so it is `only looked at`, and the camp was never touched.

## Understand The Problem

- The model's sentences are plans and not facts.
- `held` and `booked` are two things for the family: a hold ends at `until`.
- A failed try does not take away what they already have.

> **Note:** Give the same lines to the person at the operator's desk. He can go on from there without reading the whole chat.

## Coming Up With The Solution

### Example 1: a camp that was sold out and then found

The camp's first hold fails with `sold out`, the second one is good until 20:00, and then a booking fails because the card is refused. The line says held until 20:00.

**Why this example?** It has a failure before the hold and one after it, and they count differently.

### Brute force

For each part pick out its results and search from the end for the last good change. It is right, but it reads the whole trace again for every part.

### Optimal

Keep one dict with the state and the line of each part and read the trace once. Model messages are skipped. A good result always sets the state. A failed one sets it only when nothing is held or booked. In the end count the booked parts for the first line.

## Writing The Solution

Read the input, call `last_word`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + n) per case and the extra space is O(p).

Common mistake: Asking the model for this last message with no check. It has just run out of steps, it likes to sound finished, and "I will book" soon becomes "booked".

**When the agent stops early, the tools' results write the ending.**
