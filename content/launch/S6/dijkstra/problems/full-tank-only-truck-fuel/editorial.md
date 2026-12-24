## Problem

**Find the least money to drive from city 1 to city n when a pump only fills the tank completely.**

```text
Input   Output
3 2 5   23
4 1 9
1 2 3
2 3 4
```

Filling in city 1 costs 20. In city 2 the truck has 2 litres, so filling costs 3 more. The total is 23.

## Understand The Problem

- The truck starts empty, so the first move is a fill.
- Driving costs no money, only fuel.
- Fuel left at city n is simply lost.

> **Note:** With the full tank rule you cannot buy just what you need. A solution that buys one litre at a time answers a different problem and prints too little.

## Coming Up With The Solution

### Example 1: go back to a cheap pump

Take a tank of 4, with city 1 at price 10, city 2 at price 1, a road 1-2 of 1 litre and a road 1-3 of 4 litres. Fill at 1 for 40 and go straight: total 40. Or drive to 2 and fill 1 litre for 1, then return with 3 litres, which is not enough. So 40 it is.

**Why this example?** It shows that the fuel in the tank decides what is possible, so the city alone is not a state.

### Brute force

Keep money for every (city, litres) pair and improve over all pumps and roads until nothing changes.

### Optimal

Make each (city, litres) pair a node. A fill is an edge to (city, cap) with cost price times the missing litres. A road of length w goes from (u, f) to (v, f - w) with cost 0, if w is at most f. No cost is negative, so Dijkstra works. Stop at the first time a state of city n leaves the heap.

## Writing The Solution

Read the input, call `fullTankTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:full-tank-only-truck-fuel-run]]

The time complexity is O((n + m) · cap · log(n · cap)) and the extra space is O(n · cap).

Common mistake: keeping only one cost for each city, or letting the truck buy any number of litres.

**When a resource limits your moves, make its amount part of the node.**
