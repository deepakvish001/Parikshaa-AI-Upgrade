## Problem

**Compare two nested settings files and report only what somebody has to look at.**

```text
Input
1
{"trial": {"lab": {"host": "10.2.0.9", "wait_seconds": 30}, "wards": ["ICU", "OPD"]}, "live": {"lab": {"host": "10.2.0.4", "wait_seconds": 3}, "wards": ["ICU", "OPD"], "backup": true}, "may_differ": ["lab.host"], "must_differ": []}

Output
[{"at": "backup", "what": "only_live"}, {"at": "lab.wait_seconds", "what": "differs"}]
```

The host may differ, so only the wait of 30 against 3 and the setting `backup`, which the trial server lacks, are left.

## Understand The Problem

- A path names one setting; an entry in a list covers it and all that lies below.
- What one side lacks is always reported, because a missing setting is never planned.
- `same` guards the dangerous case: a trial server that talks to real patients.

> **Note:** The report names paths and no values, so it can be sent by mail without giving away an account.

## Coming Up With The Solution

### Example 1: a kitchen screen on two servers

Trial has `screen.on` 1 and `menu.lang` "ta"; live has `screen.on` true and `menu.lang` "ta". `must_differ` holds `menu`. The flat paths are the same two. 1 and true differ in type, so `screen.on` differs. The language is the same under `menu`, so it is `same`.

**Why this example?** One path is reported for being different and one for being equal.

### Brute force

Walk down both files together and carry along which entries were passed. That is right, and as fast, but a section that meets a plain value needs care at every step.

### Optimal

Flatten both files to path and value first. After that it is a comparison of two plain dicts: missing here, missing there, equal, different. Look up the two lists only for the last two.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s * l) per hospital, s settings and l entries of the lists and the extra space is O(s).

Common mistake: Trusting `==`. In Python `1 == True`, and a file with 1 may be read quite differently by the next program.

**Ask two questions of every pair of servers: what differs by accident, and what is the same by accident?**
