## Problem

**Find the two ends of the single dead stretch with a small number of button tests.**

```text
Input      Output
20 5 8 6   8 13
```

In sample 1 the probes are beds 1, 6, 11 and 16, and only bed 11 is dead. So the first dead bed is between 6 and 11, and the last one between 11 and 16. Two binary searches give 8 and 13.

## Understand The Problem

- The stretch may cross from bed n to bed 1.
- The same L limits the dead part and the working part.
- The limit is tight: there is no room to walk bed by bed.

> **Note:** A probe step of L cannot jump over either stretch, so both kinds of answers appear among the probes.

## Coming Up With The Solution

### Example 1: a stretch across the end

With 12 beds, L equal to 3 and dead beds 11, 12, 1, 2, the probes are 1, 4, 7 and 10. Only bed 1 is dead. The change from 10 to 1 has a gap of 3 and leads to bed 11. The change from 1 to 4 leads to bed 2.

**Why this example?** One of the two changes lies between the last probe and the first, which a row-like program never checks.

### Brute force

Test every bed. That needs n tests, up to a billion.

### Optimal

Test beds 1, 1 + L, 1 + 2L and so on, which is ceil(n / L) tests. The gaps between neighbours, the wrap included, are at most L. Because both stretches have at least L beds, one probe is dead and one works. Find the neighbour pair that changes from working to dead: the first dead bed lies after the working probe and not after the dead one. Binary search on the distance, taking positions modulo n. Do the same for the change from dead to working. Each search costs at most ceil(log2 L) tests.

## Writing The Solution

Read the input, call `findDead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dead-call-buttons-in-ring-ward-run]]

The time complexity is O(n / L + log L) and the extra space is O(n / L).

Common mistake: comparing only probes in number order, without the pair that wraps around.

**First space the probes so nothing can hide, then binary search each change.**
