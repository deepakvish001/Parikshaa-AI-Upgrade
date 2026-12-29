## Problem

**Turn a record of either version into one form of our own, and refuse a version we do not know.**

```text
Input
2
{"wagon": "BX-101", "state": "M", "km_left": 42, "eta": "14:05", "seal": "OK"}
{"version": "2", "wagon": {"no": "BX-202", "type": "flat"}, "status": "HELD", "left_m": 118000, "eta_min": 1290, "seals": [{"no": "S1", "intact": true}, {"no": "S2", "intact": false}]}

Output
{"eta": 845, "km_left": 42, "sealed": true, "status": "MOVING", "wagon": "BX-101"}
{"eta": 1290, "km_left": 118, "sealed": false, "status": "HELD", "wagon": "BX-202"}
```

In sample 1 one record has no version and is read by the old rules; the other is version 2. Both come out with the same five names.

## Understand The Problem

- The two versions differ in names, in depth, in units and in the way they say "sealed".
- "Not known" is `None` in our form, whichever way a zone says it.
- 0 km and minute 0 are known values.

> **Note:** When the last zone has moved, you delete one function and one line. Nothing else in the program changes.

## Coming Up With The Solution

### Example 1: the same wagon sent by an old and by a new zone

The old zone sends `"km_left": 13` and `"eta": "01:30"`. The new one sends `"left_m": 12600` and `"eta_min": 90`. The first adapter keeps 13 and works out 1 * 60 + 30 = 90. The second rounds 12600 up to 13 and keeps 90. The two results are equal.

**Why this example?** That the screen cannot tell them apart is the whole aim.

### Brute force

Rewrite each old record as a new one, and read only version 2 after that. It works well while the new form can say everything that the old one said.

### Optimal

Take the number before the point, choose the function for that version, and let it build our form. Each function handles its own missing values, and no `if version` appears anywhere else.

## Writing The Solution

Read the input, call `to_ours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for s seals and the extra space is O(1).

Common mistake: Writing `if "left_m" in record` to guess the version from the fields. A new record with an unknown distance then looks like an old one.

**The version is asked once, at the door.**
