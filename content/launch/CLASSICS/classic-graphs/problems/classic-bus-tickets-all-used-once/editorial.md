## Problem

**Starting at `depot`, use every ticket once and give the alphabetically first journey.**

```text
Input         Output
5             depot fort depot mela bazar depot
depot mela
depot fort
fort depot
mela bazar
bazar depot
```

From `depot`, `fort` is smaller than `mela`. `fort` leads back to `depot`, and then `mela`, `bazar` and `depot` use the rest.

## Understand The Problem

- Each ticket is one directed edge, and each stop is a node.
- You use every edge once, but a node can appear many times.
- Equal tickets are separate edges.

> **Note:** A journey is promised, so you never have to report failure.

## Coming Up With The Solution

### Example 1: the dead end that is first in the alphabet

Tickets: `depot` to `a`, `depot` to `b`, `b` to `depot`. Riding to `a` first ends the trip with two tickets unused. The walk does go to `a`, finds no ticket there, and writes `a` as finished first. Then it goes back to `depot`, rides to `b` and to `depot`. Reading the finished list backwards gives `depot b depot a`.

**Why this example?** It is the case where the smallest choice must come last.

### Brute force

Try the tickets in alphabetical order and undo a ride when you get stuck. The first full journey found is the answer, but the number of tries can grow like a factorial, far too slow for 50000 tickets.

### Optimal

Keep the destinations of each stop sorted, and keep a stack with the current path. From the stop on top, use the smallest unused ticket and push its end. If no ticket is left, pop the stop into a finished list. A stop where you get stuck first must be the end of the journey, so it is written first. Every side loop is finished before the stop it starts from, so after reversing it sits in the right place. Each ticket is used once, and sorting costs the most.

## Writing The Solution

Read the input, call `planTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-tickets-all-used-o-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Writing each stop into the answer as soon as you ride to it. It works until the smallest stop is a dead end.

**For a path that uses every edge, write nodes while stepping back, then reverse.**
