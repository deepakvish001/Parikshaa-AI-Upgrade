## Problem

**Decide second by second which text goes, so that callers find a place, no place is wasted and no notice is forgotten.**

```text
Input
1
{"limit": 4, "kept": 1, "late": 10, "patience": 300, "jobs": [{"at": 0, "id": "N1", "kind": "notice"}, {"at": 0, "id": "N2", "kind": "notice"}, {"at": 0, "id": "N3", "kind": "notice"}, {"at": 5, "id": "C1", "kind": "caller"}]}

Output
[[0, "N1"], [0, "N2"], [0, "N3"], [5, "C1"]]
```

Three notices leave one place of the minute, and the caller of second 5 gets it at once.

## Understand The Problem

- The kept places are counted from what is **free now**; callers use them up too.
- A notice whose patience is over is treated like a caller, kept places included.
- The order in the front line is the time of joining it, not the time of being added.

> **Note:** Choose `kept` from the log: how many callers rang in the busiest minute? The other three numbers can stay settings.

## Coming Up With The Solution

### Example 1: limit 3, kept 1, late 10, five notices, nobody rings

At second 0 two notices go, and one place is kept. At second 50 it is given back, and the third goes. At 60 two more go. Without `late` it would be two a minute for ever.

**Why this example?** It shows the price of a reserve, and how the end of the minute pays it back.

### Brute force

Sort all waiting jobs again in every second. The rules can be read off directly, but with thousands of notices each second becomes dear.

### Optimal

Keep callers and notices in two queues, each with the second in which it joins the front line. Both queues are in order, so only their first jobs are compared. Take the earlier one if it is in the front line; otherwise ask whether the first notice finds more than the kept places. Stop when neither may go.

## Writing The Solution

Make one `Line`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per second and per text and the extra space is O(jobs).

Common mistake: Giving the notices a quota of `limit - kept`. After two callers the notices still use their quota, and the next caller finds nothing.

**A good line has three parts: who goes first, what stays free, and how long anybody may wait.**
