## Problem

**Pick at most one closed station so that the largest zone gets as large as possible.**

```text
Input       Output
5 4         2 14
4 5 3 2 6
1 0 1 1 0
1 2
2 3
3 4
4 5
```

Station 2 touches the zones with 4 and 5 riders and brings 5 of its own, so the joined zone has 14.

## Understand The Problem

- A zone uses only open stations.
- A closed station can have two links into the same zone.
- Station `0` means that reopening nothing is as good as anything.

> **Note:** Reopening a station changes only the zones next to it. All other zones stay the same.

## Coming Up With The Solution

### Example 1: one station with two links to the same zone

Zone A has 5 riders and is joined to closed station X by two links. X has 1 rider. Reopening X gives 6, not 11, because A is one zone.

**Why this example?** It shows why each neighbouring zone must be counted once.

### Brute force

Reopen each closed station in turn and search the whole metro. With 10000 closed stations that is about 500 million steps.

### Optimal

Search once over the open stations and store each zone's total. Then for a closed station add its riders and each different neighbouring zone, marking a zone as used by this station. Every link is looked at a constant number of times. Keep a station only if it is strictly better.

## Writing The Solution

Read the input, call `reopenStation`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reopen-one-station-for-riders-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding a zone once per link, or keeping the totals in a 32-bit integer.

**Label the parts once, then judge every single change by its neighbours.**
