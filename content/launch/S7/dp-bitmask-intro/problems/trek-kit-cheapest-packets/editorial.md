## Problem

**Find the cheapest set of packets that holds all `k` kinds of gear.**

```text
Input       Output
3 3         9
4 2 1 2
6 1 3
9 3 1 2 3
```

Packets 1 and 2 give all three kinds for 10. Packet 3 does it alone for 9.

## Understand The Problem

- Each packet is a price and a set of kinds.
- The kinds you hold fit in one number, with one bit for each kind.
- The answer is `-1` when some kind is in no packet.

> **Note:** Since k is at most 16, there are only 65536 different sets of kinds.

## Coming Up With The Solution

### Example 1: two halves against one whole

Take 2 kinds and packets: kind 1 for 3, kind 2 for 4, both kinds for 8. From the empty set we reach {1} for 3, {2} for 4 and {1,2} for 8. From {1}, adding the second packet reaches {1,2} for 7. So 7 replaces 8.

**Why this example?** It shows a bigger set being improved later through a smaller one.

### Brute force

Try buying or skipping every packet. With 100 packets that is 2^100 choices, which never finishes.

### Optimal

Only the set of kinds you hold matters for the future. Let `dp[mask]` be the least price to hold at least the kinds in `mask`. Start with `dp[0] = 0`. Go through masks in increasing order. For every packet, `mask | covers` is never smaller than `mask`, so improve it with `dp[mask] + price`. A packet that adds nothing is skipped, so no packet is ever bought twice.

## Writing The Solution

Read the input, call `cheapestKit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-kit-cheapest-packets-run]]

The time complexity is O(2^k · m) and the extra space is O(2^k).

Common mistake: picking the packet with the best price per new kind each time. A choice that looks cheap now can force a dear packet later.

**When the number of kinds is tiny, make the set of kinds your state.**
