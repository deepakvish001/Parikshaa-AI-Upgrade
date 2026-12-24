## Problem

**Find the first cable that joins two towers already connected, and count all such cables.**

```text
Input   Output
4 5     3 2
1 2
2 3
3 1
3 4
4 2
```

Cables 1 and 2 connect towers 1, 2 and 3. Cable 3 joins 3 and 1, so it is wasted. Cable 4 brings tower 4 in. Cable 5 joins 4 and 2, which are connected, so it is wasted too.

## Understand The Problem

- Connected means directly or through any chain of earlier cables.
- A wasted cable never changes which towers are connected.
- Numbering of cables starts at 1.

> **Note:** A network is a tree as long as no cable is wasted.

## Coming Up With The Solution

### Example 1: two halves and a repeat

Take 5 towers. Cables 1-5 and 2-3 make two small networks. Cable 5-3 joins them, although both ends already had a cable. Cable 1-2 is then inside one network, so cable 4 is the first wasted one.

**Why this example?** The third cable has two used towers and is still useful. Looking at single towers is not enough.

### Brute force

Before each cable, search the earlier cables from one end to see whether the other is reached. A long chain makes this over a billion steps.

### Optimal

Keep a disjoint set union. For cable number i, find the leaders of both towers while shortening the paths. If they match, add 1 to the count and, if this is the first time, record i. Otherwise hang the smaller network under the bigger one. At the end print the recorded number, which stays -1 when nothing matched, and the count.

## Writing The Solution

Read the input, call `loopCables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-cable-closing-a-loop-run]]

The time complexity is O(n + m · α(n)) and the extra space is O(n).

Common mistake: treating a cable as wasted just because both towers already have some cable.

**An edge closes a loop exactly when its ends already share a leader.**
