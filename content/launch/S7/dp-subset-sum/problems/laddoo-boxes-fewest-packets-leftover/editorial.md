## Problem

**Open the fewest packets, at least one, so that their total leaves exactly `r` when packed into boxes of `m`.**

```text
Input         Output
5 7 3         2
12 8 20 9 5
```

With boxes of 7, the packets 12 and 5 make 17 laddoos, and 3 are left over.

## Understand The Problem

- At least one packet must be opened, even when `r` is 0.
- Only the leftover matters, not the number of boxes.
- The answer is `-1` when no group works.

> **Note:** The totals reach 10^12, too many to list. The leftovers are only `m`, at most 1000.

## Coming Up With The Solution

### Example 1: boxes of five

Packets 4, 3 and 9 with m = 5 and r = 2. Alone they leave 4, 3 and 4. Pairs give 7, 13 and 12, which leave 2, 3 and 2. So two packets are enough.

**Why this example?** It shows that a pair can reach a leftover no single packet gives.

### Brute force

Look at every group of packets. With 1000 packets that is 2^1000 groups.

### Optimal

Adding a packet of `x` to any group changes its leftover `v` into `(v + x) mod m`, whatever the group was. So keep for each leftover only the fewest packets that give it. Start with every place empty, because a group needs a packet. For each packet make a copy of the row. The packet alone gives `x mod m` with 1. Each old place `v` gives `best[v] + 1` at the new leftover. Keep the smaller value. At the end read place `r`.

## Writing The Solution

Read the input, call `fewestPackets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:laddoo-boxes-fewest-packets-le-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: starting place 0 with value 0. Then `r = 0` wrongly answers 0.

**When only the remainder is asked, the remainder can be the whole state.**
