## Problem

**Turn corrections by people into rules that are narrow enough to be safe.**

```text
Input
1
{"habits": ["origin"], "proof": 2, "events": [{"show": {"id": "P1", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"fix": {"id": "P1", "field": "origin", "value": "Taiwan"}}, {"show": {"id": "P2", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"fix": {"id": "P2", "field": "origin", "value": "Taiwan"}}, {"show": {"id": "P3", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"show": {"id": "P1", "supplier": "Luma", "fields": {"origin": "TPF"}}}]}

Output
[{"origin": {"by": "model", "value": "TPE"}}, {"origin": {"by": "model", "value": "TPE"}}, {"origin": {"by": "habit", "value": "Taiwan"}}, {"origin": {"by": "person", "value": "Taiwan"}}]
```

The third paper needs no correction any more, and the bad second reading of `P1` cannot undo what a person has decided.

## Understand The Problem

- A fix has two lives: it settles its own paper, and it is one vote for others.
- One paper has one vote for each field, and it can be changed.
- `by` tells the clerk why a value is there. Without it nobody could find a wrong rule.

> **Note:** A rule can grow old, for example when a supplier changes its form. Then new fixes outvote it by themselves.

## Coming Up With The Solution

### Example 1: a vote that moves

Proof is 1. Papers A and B were both read `C/T` and fixed to `carton` and `case`. The latest is `case`, so C shows `case`. Now somebody fixes A again, to `case`. Its old vote is gone, `case` has two papers, `carton` none.

**Why this example?** It shows that a rule should never be stored by itself: it follows from the fixes that count now.

### Brute force

Keep only the log and play it again from the start for each paper that is shown. It is short to think and gives the right answers, but each shown paper costs the whole history.

### Optimal

Keep for each paper what the model read last, and one dict of fixes with the paper and field as the key. A new fix is taken out and put in again, so the dict stays in the order of time. When a paper is shown, count the values of the fixes about the same supplier, field and text, and take the best one that has enough papers.

## Writing The Solution

Make one `Memory`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per shown field and O(1) per fix, f fixes that count and the extra space is O(p + f).

Common mistake: Storing "screen value becomes new value". After the first remembered value the screen no longer shows what the supplier writes, and the rules begin to chain.

**Learn from what was read, not from what you showed.**
