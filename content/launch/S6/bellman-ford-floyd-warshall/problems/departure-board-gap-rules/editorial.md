## Problem

**Find the earliest departure minute for every flight under windows and gap rules, or say that it cannot be done.**

```text
Input             Output
4 4               40 70 90 55
0 0 90 0
200 200 200 200
1 2 3 20
1 1 4 15
1 1 2 30
2 1 3 50
```

Flight 3 is forced to 90. That drags flight 1 up to 40, which then pushes flights 2 and 4 to 70 and 55.

## Understand The Problem

- "At least" pushes the later flight; "at most" pushes the earlier one.
- A window gives a starting value and a ceiling.
- All rules must hold together, not one at a time.

> **Note:** Times only ever move later from the ready minute, and only as far as some rule demands. That is why the result is the earliest possible.

## Coming Up With The Solution

### Example 1: an at most rule that pulls

Take flights 1 and 2 with ready minutes 0 and 50, and the rule that 2 leaves at most 20 after 1. Flight 2 stays at 50, and flight 1 must move to 30.

**Why this example?** Many solutions delay only the second flight and miss that the first one must move.

### Brute force

A flight's minute is the longest chain of gaps that ends at it, so walk every chain without repeats from every flight, after checking that no circle of rules has a positive total. The number of chains explodes, so it only serves to check tiny cases.

### Optimal

Write rule 1 as t[v] ≥ t[u] + d and rule 2 as t[u] ≥ t[v] - d. Both say "one minute is at least another plus a gap". Start with t = ready. Pass over all rules and raise any minute that is too small. The values are the longest chains of gaps from a ready minute, and a useful chain has fewer than n rules. So if the passes still change something after n rounds, some circle of rules has a positive total and there is no answer. A minute above its last value also means NO.

## Writing The Solution

Read the input, call `departureTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:departure-board-gap-rules-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: handling "at most" as a final check only. It is a rule that can move the earlier flight.

**Difference rules are edges, and the earliest solution is a longest path.**
