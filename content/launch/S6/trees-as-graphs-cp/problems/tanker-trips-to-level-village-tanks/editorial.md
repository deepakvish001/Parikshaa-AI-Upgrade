## Problem

**Find the fewest loaded metres that bring every tank except tank 1 to zero.**

```text
Input         Output
5 10          23
0 7 8 -25 4
1 2 3
2 3 5
1 4 2
4 5 6
```

Behind the roads 2-3, 1-2, 4-5 and 1-4 the balances are 8, 15, 4 and -21. With cap 10 they need 1, 2, 1 and 3 trips: the metres are 5 + 6 + 6 + 6 = 23.

## Understand The Problem

- The balance behind a road must all cross that road.
- A part load costs the same as a full one.
- The headworks absorbs whatever is left at tank 1.

> **Note:** Water can wait in a tank, so trips on a road can be shared by many villages.

## Coming Up With The Solution

### Example 1: two needs that share a road

Take cap 5, tanks 2 and 3 each short by 3 litres, with road 1-2 of 4 m and 2-3 of 1 m. Road 2-3 needs 1 trip, 1 m. Road 1-2 carries 6 litres, so 2 trips, 8 m. Total 9 m.

**Why this example?** It shows sharing on the top road and rounding up.

### Brute force

For every road, walk the part behind it and add balances. That is about n squared steps.

### Optimal

Root at tank 1. In reverse breadth-first order, the value of a tank is its own balance plus its children's. The road above it needs `ceil(abs(value) / cap)` trips. Add trips times length, then pass the value up. Use 64-bit totals.

## Writing The Solution

Read the input, call `tankerMetres`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-trips-to-level-village-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rounding the trips down, or adding the absolute values of single tanks instead of their sum.

**Opposite balances below a point cancel before the road above them.**
