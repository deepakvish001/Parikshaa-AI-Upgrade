## Problem

**Share the places of a test set among the kinds of calls, then pick calls spread over the season.**

```text
Input
1
{"places": 4, "least": 1, "calls": [{"id": "C1", "at": "2026-07-01T09:10", "kind": "pest"}, {"id": "C2", "at": "2026-07-01T09:40", "kind": "pest"}, {"id": "C3", "at": "2026-07-02T10:00", "kind": "loan"}, {"id": "C4", "at": "2026-07-03T08:15", "kind": "pest"}, {"id": "C5", "at": "2026-07-09T12:00", "kind": "pest"}]}

Output
{"loan": ["C3"], "pest": ["C1", "C4", "C5"]}
```

Each kind has one place after step 1. Loan has no call left, so both free places go to pest. Its three calls lie at positions 0, 2 and 3 of its sorted list.

## Understand The Problem

- `least` protects kinds that are rare but costly when they go wrong.
- A kind smaller than `least` leaves its unused places for step 2.
- The positions need the list sorted by time; the input is not.

> **Note:** Because rare kinds now have more than their share, the mean over the set is no longer the mean over real calls. Report each kind by itself too.

## Coming Up With The Solution

### Example 1: 6 pest calls, 3 water calls, 1 seed call, five places, least 1

After step 1 each has one place and two are left. The values are pest 6 / 2 = 3 and water 3 / 2 = 1.5, so pest gets one. Now pest has 6 / 3 = 2, still more than water, and gets the last one: 3, 1, 1.

**Why this example?** It shows that a value falls when the kind gets a place, and that the rare kind is safe all the same.

### Brute force

Write down every place that a kind could ever claim with its value, sort all these claims and take the first ones. It gives the same shares, since a kind's own values only fall.

### Optimal

Group the calls by kind and count. Give the minimum, limited by the count. Then loop over the free places and give each to the largest value, with the name for ties. Last, sort each group by time and id and take the positions of the formula.

## Writing The Solution

Read the input, call `choose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + p * k) per case and the extra space is O(n).

Common mistake: Taking the first calls of each kind. The numbers look right, but the set knows only the first days of the season.

**Spread a test set twice: over the kinds and over the time.**
