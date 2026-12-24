## Problem

**Find the shortest trip from the office to the shop and then to the customer.**

```text
Input     Output
5 4 4 5   5
1 2
2 4
2 3
3 5
```

The shop is junction 4. The office is 2 roads from it, and the customer is 3 roads from it, so the trip takes 5 minutes.

## Understand The Problem

- The order is fixed: office, shop, customer.
- Every road takes 1 minute, so minutes are the number of roads.
- You may ride the same road twice.

> **Note:** Because the two parts do not limit each other, each part can be made shortest on its own.

## Coming Up With The Solution

### Example 1: a small city with a dead end

Take roads 1-2, 1-3 and the shop at 3 with the customer at 2. From the shop, junction 1 is 1 minute away and junction 2 is 2 minutes away. The trip takes 3 minutes.

**Why this example?** The rider has to come back through the office, which shows that repeating a road is allowed.

### Brute force

Keep improving the distance over every road until nothing changes. This can need as many rounds as there are junctions, about 50000 rounds over 60000 roads.

### Optimal

A breadth-first search visits junctions in order of distance, so the first time it reaches a junction is the shortest way. Start it at the shop. Roads are two-way, so the distance from the shop to the office equals the distance from the office to the shop. Add the two distances. If one of them was never reached, the answer is -1.

## Writing The Solution

Read the input, call `fewestMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-picks-parcel-then-deli-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding the two distances without checking that both are real. An unreached place has -1, and the sum looks like a normal number.

**One search from the middle stop answers both halves of the trip.**
