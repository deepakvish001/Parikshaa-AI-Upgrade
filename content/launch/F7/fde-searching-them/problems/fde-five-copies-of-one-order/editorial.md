## Problem

**Fill a small screen with different things, best first, and still say where the copies are.**

```text
Input
2
{"hits": [{"id": "WCD/1", "scheme": "cycle", "text": "Every girl of class 9 gets a cycle."}, {"id": "WCD/2", "scheme": "cycle", "text": "Every girl of class 9 gets a new cycle."}, {"id": "EDU/7", "scheme": "hostel", "text": "Rooms near the school."}], "k": 2, "per": 2, "same": 60}
{"hits": [], "k": 3, "per": 1, "same": 50}

Output
[{"also": ["WCD/2"], "id": "WCD/1"}, {"also": [], "id": "EDU/7"}]
[]
```

WCD/2 has the words of WCD/1 and one more, so it goes under WCD/1. The place that it would have taken shows the hostel.

## Understand The Problem

- The question about copies comes first; a copy never waits and never uses up the share of its scheme.
- The share is only for round 1: a free place helps nobody.
- Copies are found across schemes too, because offices file one order under different names.

> **Note:** With vectors at hand the likeness may be a cosine instead of common words. The two rounds stay as they are.

## Coming Up With The Solution

### Example 1: `k` 3, `per` 1, `same` 50, four hits

P1 of pension `a b` is shown. P2 of pension `c d` waits. C1 of cycle `c d e` is shown. P3 of pension `f` waits. In round 2 P2 shares 2 of 3 words with C1 and joins it. P3 takes the last place.

**Why this example?** It shows why the copies must be looked for again in round 2: when P2 was set aside, C1 was not there yet.

### Brute force

Write a table of all pairs that are copies, and a state for each hit. Go twice over the list and note what happens. Every rule can be read from the table, at the price of comparing all pairs.

### Optimal

One function walks over a list of hits with a share. It compares with the shown hits in their order and stops at the first copy; then it asks for the share; then it shows. It gives back who waits, and is called again with these and a share of `k`.

## Writing The Solution

Read the input, call `varied`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k · w) per case, with n hits of w words and the extra space is O(n · w).

Common mistake: Making the share a hard limit. When the caller asks about one scheme only, the screen then has one line and four empty places.

**Variety decides who goes first, not who is allowed at all.**
