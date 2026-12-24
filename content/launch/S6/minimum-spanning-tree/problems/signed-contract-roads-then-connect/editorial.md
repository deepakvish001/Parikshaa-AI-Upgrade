## Problem

**Connect all villages with the least money when the signed roads must all be paid.**

```text
Input     Output
4 5       16
1 2 9 1
2 3 4 0
1 3 5 0
3 4 3 0
2 4 8 0
```

The signed road costs 9 and joins 1 and 2. Among the rest, cost 3 joins 3 and 4, cost 4 joins 3 to the signed group, and then everything is connected. The total is 16.

## Understand The Problem

- `s = 1` means the road is certainly repaired and paid.
- Signed roads may form loops; they are still paid.
- `-1` means some village can never be reached.

> **Note:** A signed road also helps, because it connects villages that other roads then need not connect.

## Coming Up With The Solution

### Example 1: two signed pieces

Take 5 villages with signed roads 1-2 (cost 7) and 3-4 (cost 2), and unsigned roads 2-3 (cost 5), 1-4 (cost 6) and 4-5 (cost 1). Pay 9 for the signed ones. Then take cost 1, then cost 5. Cost 6 would close a loop. The total is 15.

**Why this example?** Both signed roads act as ready-made groups, and one of the unsigned roads becomes useless because of them.

### Brute force

Pay the signed roads, label the groups, then repeatedly scan all roads for the cheapest one between two labels. That costs O(n · m).

### Optimal

The signed cost is fixed, so only the rest can be chosen. Union the ends of every signed road first. Each group is now a single place. On these places, the normal greedy applies: take unsigned roads from cheapest up and skip those inside one group. At the end, one group means success.

## Writing The Solution

Read the input, call `totalRepair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signed-contract-roads-then-con-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: paying a signed road only if it joins two different groups. The contract is paid even when it closes a loop.

**Forced edges go into the disjoint set before any choice is made.**
