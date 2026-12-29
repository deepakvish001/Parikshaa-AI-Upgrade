## Problem

**Say for a time read on a strange clock whether it lay before the cut-off on the gateway's clock, and only if the logs prove it.**

```text
Input
1
{"messages": [{"from": "gateway", "to": "link", "sent": 1000, "got": 990}, {"from": "link", "to": "gateway", "sent": 1010, "got": 1026}], "asked": [{"machine": "link", "at": 1983}, {"machine": "link", "at": 1995}], "cutoff": 2000}

Output
{"offsets": {"link": [-16, -10]}, "verdicts": ["before", "not before"]}
```

The offset lies from -16 to -10. So 1983 was at 1993 to 1999, all before 2000, and 1995 was at 2005 to 2011, all after it.

## Understand The Problem

- Clock time minus offset is gateway time.
- The tightest limits come from the quickest messages.
- One limit alone can settle one of the two verdicts.

> **Note:** This does not see a clock that drifts slowly or one that was changed by very little. In a report write the limits next to the verdict.

## Coming Up With The Solution

### Example 1: a link that runs ahead

Messages to the link give at most 30 and at most 12, so 12 holds. One back gives at least 7. The cut-off is 1000. A time of 1006 was at 999 at the latest: before. A time of 1012 was at 1000 at the earliest: not before. For 1009 nobody can say.

**Why this example?** Three times a few milliseconds apart get three different answers.

### Brute force

Search all messages of the machine for every question, sort the limits, and try the lowest and the highest offset. Right, but the same limits are worked out again and again.

### Optimal

One pass keeps two numbers for each machine: the smallest `got - sent` of messages to it, the greatest `sent - got` of messages from it. If they cross, the clock was changed. Otherwise the lowest offset gives the latest possible moment and proves "before", and the highest gives the earliest and proves "not before".

## Writing The Solution

Read the input, call `judge_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) per case and the extra space is O(m).

Common mistake: Taking the middle of the limits as the truth. It sounds exact, and it decides a quarrel about money by guessing.

**"The logs cannot say" is an honest answer, and sometimes the right one.**
