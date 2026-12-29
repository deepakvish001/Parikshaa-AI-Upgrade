## Problem

**Show for every truck the newest message by the sender's own numbers, and count those that came too late to matter.**

```text
Input
1
{"messages": [{"truck": "KA-51", "boot": 3, "n": 41, "door": "open", "temp": -14}, {"truck": "KA-51", "boot": 3, "n": 43, "door": "shut", "temp": -17}, {"truck": "TN-07", "boot": 0, "n": 8, "door": "shut", "temp": -18}, {"truck": "KA-51", "boot": 3, "n": 42, "door": "open", "temp": -12}]}

Output
{"KA-51": {"door": "shut", "late": 1, "temp": -17}, "TN-07": {"door": "shut", "late": 0, "temp": -18}}
```

KA-51 sends 41, 43 and 42 in this order of arrival. After 43 the board is right, so 42 may not touch it. It is counted in `late`.

## Understand The Problem

- The order of arrival tells how the networks behaved, not what happened in the truck.
- `boot` and `n` together are the version; `n` alone is not, because it starts again.
- `temp` is taken as it is. A missing value on the newest message is news too: the sensor is silent.

> **Note:** Many teams first try to sort by a time stamp. It works until one box has a wrong clock. A counter made by the sender has no such trouble.

## Coming Up With The Solution

### Example 1: a fish van at the harbour gate

The van sends (1, 7) open, then (1, 9) shut, and at last (1, 8) open arrives. The pair (1, 8) is below (1, 9), so the board stays shut and `late` is 1. After a restart (2, 1) comes, which is above both.

**Why this example?** It shows all three meetings in a row: newer, late, and newer after a restart.

### Brute force

Collect the messages of each truck, sort them by version, and take the last one. This gives the right door, but the board has to wait for the whole list, while the guard looks at it now.

### Optimal

Keep what each truck shows and the pair `(boot, n)` it came from. A message enters only if its pair is greater. Otherwise add one to `late`. Every message is looked at once.

## Writing The Solution

Read the input, call `board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(m) for m trucks.

Common mistake: Writing each message straight to the board, because "the last one is the latest". It works in every test on the office network and fails on the road.

**The last to arrive is not the last to happen, so compare versions before you overwrite.**
