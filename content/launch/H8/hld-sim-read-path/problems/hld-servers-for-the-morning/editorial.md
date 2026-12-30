## Problem

**Pick one type of server and a count, so that the morning rush fits, the rack holds them and the bill stays in the budget.**

```text
Input
2
{"pupils": 60000, "pages": 6, "minutes": 10, "slots": 4, "types": [{"rps": 200, "price": 14}, {"rps": 500, "price": 30}, {"rps": 2000, "price": 110}], "budget": 62}
{"pupils": 60000, "pages": 6, "minutes": 10, "slots": 1, "types": [{"rps": 200, "price": 14}, {"rps": 500, "price": 30}, {"rps": 2000, "price": 110}], "budget": 115}

Output
{"type": 1, "servers": 2}
busy:ok rack:ok cost:ok
{"type": 2, "servers": 1}
busy:ok rack:ok cost:ok
```

2 servers of type 1 take 600 requests a second at 60% busy, for 60. 5 small ones would not fit in the rack.

## Understand The Problem

- The load is counted for the rush, not for the day. The same pages over 24 hours would look like almost nothing.
- A server that is 70% busy still has room for a morning that is a little worse.
- Servers are rented whole, so the last one may stand half empty and still costs its full price.

> **Note:** The judge does not compare your design with ours. It runs yours.

## Coming Up With The Solution

### Example 1: the same rush, two price tags

Say the load is 210 requests a second. A server of 100 may take 70, so you need 3; at 12 each this is 36. A server of 1000 may take 700, so 1 is enough; it costs 90. For each request the big one is cheaper, 0.09 against 0.12. For this load it is more than twice as dear.

**Why this example?** The price for each request tells you nothing until you know how full the last server is.

### Brute force

Trying every count from 1 to 100 for each type works too, because the ranges are tiny.

### Optimal

For each type, one division gives the fewest servers at 70%, rounded up. More servers of that type only add to the bill and to the rack, so no other count is worth a look. Leave out the types that need more than the rack has. Then compare at most 5 bills and check the smallest against the budget.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(types) and the extra space is O(1).

Common mistake: Working with the average of the whole day. The portal is asleep at noon and must live through 8 in the morning.

**Size for the rush, leave room in each server, round up, and only then look at the price.**
