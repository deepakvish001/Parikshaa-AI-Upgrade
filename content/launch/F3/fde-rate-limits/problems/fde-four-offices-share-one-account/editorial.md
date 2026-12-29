## Problem

**Share each minute so that small asks are met in full and the big ones get equal parts, and let the odd texts go round.**

```text
Input
1
{"limit": 10, "offices": [{"name": "Flood", "most": 100}, {"name": "Schools", "most": 100}], "minutes": [{"Flood": 3, "Schools": 4}, {"Flood": 20, "Schools": 20}]}

Output
[{"Flood": 3, "Schools": 4}, {"Flood": 5, "Schools": 5}]
```

Minute 1 has room for everything. In minute 2 both ask for more than half, so each gets half.

## Understand The Problem

- Not sent is not lost: it waits and counts in the next minute.
- An office's own `most` belongs to its ask, before anything is shared.
- The odd texts look back to earlier minutes, not to this one.

> **Note:** If one office pays for more, give it a weight. The method stays the same, with parts in proportion to the weights.

## Coming Up With The Solution

### Example 1: limit 100, asks of 10, 30, 80 and 500

10 times 4 offices is below 100, so 10 is served and 90 are left. 30 times 3 is exactly 90, so 30 is served and 60 are left. 80 times 2 is more than 60, so the last two get 30 each.

**Why this example?** The part grows from 25 to 30 because the small office did not need its own.

### Brute force

Hand out one text at a time in rounds. This is the rule itself, but a limit of a million means a million steps each minute.

### Optimal

Sort by what each office can use. While the current ask, given to all offices still to come, fits into what is left, serve it in full. When it does not fit, divide what is left equally among them; the remainder goes one each to those who have sent the least so far.

## Writing The Solution

Make one `Sharer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) per minute, k offices and the extra space is O(k).

Common mistake: Sharing first and cutting to `most` afterwards. The part that was cut off reaches nobody, and the account stands idle while people wait.

**Serve the smallest ask first, then share what it left.**
