## Problem

**Carry a request from desk to desk with everything known, and stop when a desk would only see the same again.**

```text
Input
1
{"start": "visa", "request": "Oman in May", "most": 10, "desks": {"visa": [{"to": "planner", "facts": {"country": "India"}, "note": "Need the dates"}], "planner": [{"to": "visa", "facts": {"country": null}, "note": "Visa first"}]}}

Output
{"asked": [{"facts": {}, "name": "visa", "notes": 0}, {"facts": {"country": "India"}, "name": "planner", "notes": 1}], "returned": {"paper": {"facts": {"country": "India"}, "notes": [{"by": "visa", "note": "Need the dates"}, {"by": "planner", "note": "Visa first"}], "request": "Oman in May"}, "person": "going round"}}
```

The visa desk lets the paper go with `{"country": "India"}`. The planner sends it back with nothing new, so the reason is `going round`.

## Understand The Problem

- The paper carries facts, not only the last note.
- `None` says "I do not know" and must not erase what another desk knows.
- A second visit is right when there is news.

> **Note:** `most` still has its place. Two desks that change one date to and fro always have news, and only the count ends that.

## Coming Up With The Solution

### Example 1: a family, two desks and one missing date

The planner hands on 4 people. The visa desk adds the country and hands back: this is news, so the planner gets the paper. It adds nothing and hands to the visa desk again. That desk let it go with exactly these facts, so a person takes over.

**Why this example?** The first return is useful and the second is not, though both look the same from outside.

### Brute force

Keep the log of all hand overs and work the facts out from the start whenever they are needed. It is slow but has only one thing to keep.

### Optimal

Update the paper first, then store a copy of its facts under the desk's name. Compare the facts of the desk that comes next with the paper. If they are equal, stop; else check the count and go on.

## Writing The Solution

Read the input, call `handle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h · f) per case, for h hand overs and f facts and the extra space is O(d · f) for d desks.

Common mistake: Storing the same dict and not a copy. Each later fact then appears in it too, so every return looks like going round.

**A request may come back to a desk, but only with news.**
