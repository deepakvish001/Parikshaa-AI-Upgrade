## Problem

**Find, for every town, the nearest warehouse, with the smaller number on a tie.**

```text
Input   Output
6 5 2   1 1 1 5 5 5
5 1
1 2 3
2 3 4
3 4 2
4 5 5
5 6 1
```

Warehouse 1 reaches town 3 after 3 + 4 = 7 km, and warehouse 5 after 5 + 2 = 7 km. The smaller number, 1, wins.

## Understand The Problem

- Distance is the total km, not the number of roads.
- A warehouse town answers with its own number.
- A town with no way to any warehouse answers 0.

> **Note:** The warehouse towns may be listed in any order.

## Coming Up With The Solution

### Example 1: a town in the middle

Take 3 towns in a line with 4 km on both roads, and warehouses at 1 and 3. Town 2 is 4 km from both. Whichever arrives first, the smaller number 1 must stay. The answer is 1 1 3.

**Why this example?** It is the smallest case where the order of the heap must not decide the tie.

### Brute force

Improve the pair (distance, warehouse) over all roads until nothing changes. A long line needs thousands of rounds.

### Optimal

Think of one extra start joined to every warehouse by 0 km. So put all warehouses in the heap at distance 0. When a town improves, it takes the warehouse of the town it came from. When the distance is equal, keep the smaller warehouse. Every town that could give this distance is settled earlier, so the number is final when the town is taken.

## Writing The Solution

Read the input, call `servingWarehouse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-warehouse-for-each-tow-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: running one search for each warehouse, which repeats the same work thousands of times.

**Many starts are still one search.**
