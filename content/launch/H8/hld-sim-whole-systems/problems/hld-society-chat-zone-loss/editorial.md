## Problem

**Find zones, kind of server, servers, store machines and copies that carry the peak with one zone gone.**

```text
Input
2
{"online": 240000, "messages": 6000, "kinds": [[10000, 100, 10], [20000, 400, 18], [40000, 100, 30]], "back_s": 60, "history": 10, "store_ops": 10000, "safe": 1, "zone_price": 100, "store_price": 30, "copy_price": 20, "budget": 965}
{"online": 240000, "messages": 6000, "kinds": [[10000, 100, 10], [20000, 400, 18], [40000, 100, 30]], "back_s": 60, "history": 10, "store_ops": 10000, "safe": 1, "zone_price": 100, "store_price": 30, "copy_price": 20, "budget": 950}

Output
{"zones": 2, "kind": 0, "servers": 24, "stores": 4, "copies": 2}
room:ok back:ok store:ok safe:ok cost:ok
null
no design
```

with a minute to come back, cheap slow servers in 2 zones do, and their storm stays small.

## Understand The Problem

- All sizes are for the zones left, but the price is for all zones.
- More zones mean fewer lost people and less spare room, and one more fixed price for each.
- The servers set the speed of the storm, and the stores must stand it.

> **Note:** The judge does not compare your design with ours. It takes a zone out of yours and counts.

## Coming Up With The Solution

### Example 1: the storm behind the door

Say 10 servers are left and each lets in 300 people a second. Each person reads 10 old messages, so 30000 requests a second hit the stores. Slower servers with 100 people a second make 10000 of them. If the time to come back allows it, the slow door saves store machines.

**Why this example?** The door looks like a matter of servers alone, and its price shows up in the stores.

### Brute force

The ranges hold 4 × 3 × 100 × 100 × 5 designs, that is 600,000 for one case.

### Optimal

Copies cost money and never help beyond `safe + 1`, so take that many. Then go through all pairs of zones and kind. For one pair the room and the time to come back each give a least number of servers; take the larger. One more server would only raise the price and the storm, so the least is right. Now the storm is known, and one division gives the store machines. Compare the whole price of the 12 pairs.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(zones · kinds) and the extra space is O(1).

Common mistake: Settling the servers first, by their own price, and the stores later. The choice that saves 50 on servers can cost 200 on stores.

**Design for the minute after the loss, when the people left without a zone all knock at once.**
