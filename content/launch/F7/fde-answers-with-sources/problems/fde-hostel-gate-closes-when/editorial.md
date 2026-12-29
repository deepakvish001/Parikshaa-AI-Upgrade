## Problem

**Of many versions of a rule, let only the one that holds today reach the model.**

```text
Input
1
{"day": "2026-03-14", "passages": [{"id": "C-1", "topic": "hostel/gate", "issued": "2025-06-20", "starts": "2025-07-01", "ends": null, "text": "Gates close at 9 pm."}, {"id": "C-2", "topic": "hostel/gate", "issued": "2026-01-05", "starts": "2026-01-10", "ends": null, "text": "Gates close at 10 pm."}]}

Output
{"aside": {"C-1": "older"}, "use": ["C-2"]}
```

`C-1` was never ended by anybody, so it is still in force on paper. The newer `C-2` replaces it.

## Understand The Problem

- `use` goes into the prompt. `aside` goes into the log, where the office can see why a circular was not used.
- A festival rule ends by itself, and the older rule comes back without a new circular.
- A passage without text is a decision too: it says that there is no rule now.

> **Note:** A question about another day, "Was I late in January?", needs the same function with that day.

## Coming Up With The Solution

### Example 1: the mess timing

Day 10 June. A starts in January, B runs from 1 to 9 June, C starts on 1 July. B is over and C has not begun. A is alone, so it is used.

**Why this example?** Both later circulars are out of play on this day, so the oldest one still counts.

### Brute force

For each passage check its dates, then look at all others for a newer one on the same topic that is in force. With 300 passages that is 90,000 comparisons for one question.

### Optimal

In one walk set aside what is not in force. For the others remember per topic the largest `(starts, issued, place)`. In a second walk everything that is not the largest of its topic is "older".

## Writing The Solution

Read the input, call `rules_today`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Looking for the newest first and checking the dates after that. If the newest starts in July, the topic then has no rule at all in March.

**First ask what holds today, and only then what is newest.**
