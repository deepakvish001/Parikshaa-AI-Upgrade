## Problem

**Set three numbers once, so that the same rule survives a quiet day, a crowd and the loss of a zone, and still costs little on most days.**

```text
Input
2
{"days": {"normal": [200, 220, 300, 420, 500, 420, 300, 220], "festival": [300, 400, 600, 800, 900, 700, 500, 300], "outage": [200, 220, 300, 400, 480, 400, 300, 220]}, "per_server": 100, "zones": 3, "cut_at": 4, "lost_limit": {"normal": 0, "festival": 100, "outage": 50}, "quota": 20, "price": 10, "budget": 480}
{"days": {"normal": [200, 220, 300, 420, 500, 420, 300, 220], "festival": [300, 400, 600, 800, 900, 700, 500, 300], "outage": [200, 220, 300, 400, 480, 400, 300, 220]}, "per_server": 100, "zones": 3, "cut_at": 4, "lost_limit": {"normal": 0, "festival": 100, "outage": 50}, "quota": 14, "price": 10, "budget": 480}

Output
{"target": 56, "least": 2, "hold": 0}
normal:ok festival:ok outage:ok quota:ok cost:ok
null
no design
```

A target of 56 keeps enough servers running for the cut and the festival; the quota of 14 then forbids just this target.

## Understand The Problem

- `target` keeps room that grows with the load. It pays off on climbs and on the festival.
- `least` keeps room that is there before anything has happened. It pays off at the start of the day and in a sudden cut.
- `hold` keeps the room of a while ago. It pays off when calls come in waves.

> **Note:** All three cost servers on the normal day, and that day is the bill. So the question is which mix of the three buys the safety most cheaply.

## Coming Up With The Solution

### Example 1: room for a lost zone

Say 400 calls come in each slot, a server takes 100 and there are 3 zones. With `target` 100 the fleet is 4, the fullest zone holds 2, and 200 calls are lost in the slot of the cut. With `target` 66 the fleet is 7. The cut takes 3, and the 4 left are just enough.

**Why this example?** The rule needs a slot to answer a surprise. What is not running already when the cut comes cannot help in that slot.

### Brute force

Play three days for each of the 163,800 rules. With 36 slots that is about 18 million steps for one case.

### Optimal

Take the pairs of `target` and `hold`; there are 819. For a pair, note the fleet that the rule asks for by itself. A larger `least` never loses more calls and never needs fewer servers, so the smallest one that keeps all three days is the best for this pair. Halve the range to find it, in 8 steps. Then check the quota, add up the normal day, and keep the cheapest rule.

## Writing The Solution

Read the input, call `rule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(targets · holds · slots · log least) and the extra space is O(slots).

Common mistake: Tuning one number for each day: `least` for the outage, `target` for the festival, `hold` for the waves. Each looks right alone, but together they pay for the same room three times.

**Test a scaling rule on the days you fear, and pay for it on the days you have.**
