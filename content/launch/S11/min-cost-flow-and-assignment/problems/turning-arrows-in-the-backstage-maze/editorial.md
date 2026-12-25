## Problem

**Turn some signs, at the smallest cost, so that every room has as many arrows in as out.**

```text
Input   Output
4 4     9
1 2 5
3 2 2
3 4 4
1 4 7
```

Rooms 1 and 3 have two arrows out, rooms 2 and 4 two in. Turning one arrow out of 1 and one out of 3 fixes all four, and the cheapest choice costs 9.

## Understand The Problem

- Turning a sign changes the difference of its two rooms by 2 each, in opposite directions.
- So a room with an odd number of passages can never be balanced.
- With all differences even, an answer always exists.

> **Note:** The turned arrows form paths from rooms with too many exits to rooms with too many entries.

## Coming Up With The Solution

### Example 1: a detour

Room 1 has two extra exits and room 5 two extra entries. There is one direct passage for 100 and another for 100, and a chain of four passages of cost 1 each. The chain can be used once, so turn it for 4, and take one direct passage for 100. The total is 104.

**Why this example?** A sign can be turned only once, so the second path needs another road.

### Brute force

Try keeping or turning each of the m signs and check the rooms. With 400 passages that is far beyond reach.

### Optimal

Let the difference of a room be out minus in. Turning u to v lowers it by 2 at u and raises it by 2 at v. If some difference is odd, print -1. Otherwise connect the source to every positive room with half its difference, every negative room to the sink, and keep each passage as an edge of capacity 1 and cost w. The minimum cost maximum flow is the answer. The reverse edges let a later path cancel an arrow chosen earlier.

## Writing The Solution

Read the input, call `cheapestFlips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-arrows-in-the-backstag-run]]

The time complexity is O(m² · n) in the worst case and the extra space is O(n + m).

Common mistake: allowing an arrow to carry two paths, or forgetting to halve the difference.

**Reversal problems become flows where each turned edge moves two units of balance.**
