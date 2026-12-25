## Problem

**Add the crates of the pumps on every contour line and print the totals from line 0 down.**

```text
Input   Output
6       3
5 2 3   13 10 2
3 4 5
8 6 0
2 0 0
6 0 0
1 0 0
```

Pumps 1 and 3 are joined by a right channel, so both are on line 0 with 13 crates. Pumps 2, 5 and 6 are on line 1 with 10. Pump 4 is on line 2 with 2.

## Understand The Problem

- A right channel keeps the line number and a left channel adds 1.
- The line of a pump is the number of left channels on the way from pump 1.
- Lines have no gaps: to reach line 2 the water must pass line 1.

> **Note:** Pump numbers can be in any order, so a simple loop from 1 to n does not visit parents first.

## Coming Up With The Solution

### Example 1: a short farm with two turns

Take 4 pumps. Pump 1 has 2 crates and a left channel to pump 2. Pump 2 has 5 crates and a right channel to pump 3 with 4 crates. Pump 3 has a left channel to pump 4 with 1 crate. Line 0 is 2, line 1 is 5 + 4 = 9 and line 2 is 1.

**Why this example?** Pumps 2 and 3 are at different depths but on the same line, so depth is not the line number.

### Brute force

For each pump, walk up to pump 1 and count the left turns. When the channels make one long path this is about 800 million steps for 40000 pumps.

### Optimal

Keep a stack of waiting pumps with their line numbers, starting with pump 1 on line 0. Take one out and follow right channels to the end, adding every pump to that line. Each left channel you pass goes on the stack with line + 1. Every pump is handled once.

## Writing The Solution

Read the input, call `lineTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-channel-contour-l-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping totals in a 32-bit type. 40000 patches of a million crates is 40 billion.

**The line number travels with the walk: right keeps it, left adds one.**
