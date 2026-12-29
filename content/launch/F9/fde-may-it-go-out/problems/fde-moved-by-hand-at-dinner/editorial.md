## Problem

**Report when the new version becomes clearly worse than the old one in the last minutes, and when that ends.**

```text
Input
1
{"events": [{"at": 1, "by": "old", "moved": false}, {"at": 2, "by": "new", "moved": false}, {"at": 3, "by": "old", "moved": false}, {"at": 4, "by": "new", "moved": true}, {"at": 8, "by": "new", "moved": false}, {"at": 9, "by": "old", "moved": false}, {"at": 11, "by": "new", "moved": false}, {"at": 15, "by": "old", "moved": false}], "minutes": 10, "need": 2, "gap": 20}

Output
[[4, "on"], [15, "off"]]
```

The alarm goes on at minute 4 and off at 15, when the one moved complaint has left the window.

## Understand The Problem

- The old version is the measure for how hard this evening is.
- The window holds the minutes after `m - minutes` up to `m`; an event exactly `minutes` old is out.
- Too few events is not an all-clear, so the alarm keeps its state.

> **Note:** A window of 10 minutes rings early and often, one of 60 minutes late and calmly. Choose it with the desk, by how many complaints they can bear before somebody looks.

## Coming Up With The Solution

### Example 1: one busy minute

The old version has 0 of 1 moved. In minute 5 four new ones arrive, the first of them moved. After the first it would be 1 of 1, after all four it is 1 of 4. With a gap of 30 there is no alarm.

**Why this example?** It shows why a minute is judged only when it is complete.

### Brute force

For each minute read all events and pick those in the window. With 5000 events in a day that is millions of comparisons, evening after evening.

### Optimal

Keep seen and moved for both versions. One index takes events in, the other takes out what is too old, so each event is touched twice. At the last event of a minute check `need`, then compare by multiplying, and write down a change only when the state differs.

## Writing The Solution

Read the input, call `alarms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) per case and the extra space is O(1).

Common mistake: A fixed line for the new version alone. It rings in every storm, and after a week nobody at the desk looks at it any more.

**Judge the new version by the old one, in the same minutes.**
