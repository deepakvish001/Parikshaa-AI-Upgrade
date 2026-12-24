## Problem

**Find the most cash she can hold at village n, keeping the box never below zero.**

```text
Input    Output
3 3 5    3
1 3 -9
1 2 4
2 3 -6
```

The road from 1 to 3 costs 9 and the box has 5, so it is closed to her. Through village 2 she has 9, pays 6, and arrives with 3.

## Understand The Problem

- Each road adds `w`, which may be negative.
- A road is usable only when the cash stays at 0 or more.
- `-2` needs a gaining loop that she can afford and that leads to village `n`.

> **Note:** Being richer never closes a road. So only the richest arrival at each village matters.

## Coming Up With The Solution

### Example 1: a small loop that pays for the last road

Take `c = 1` with roads 1-2 adding 2, 2-1 costing 1, and 2-3 costing 6. At first she has 3 at village 2. Each loop adds 1, so later she can pay 6 and keep any amount she likes. The answer is `-2`.

**Why this example?** A road that looks closed at first opens after a few loops.

### Brute force

Store every pair of village and cash amount. With amounts near a million that is hundreds of millions of pairs.

### Optimal

Keep the best cash for every village and relax all roads repeatedly, skipping those that would go below zero. Without a gaining loop, everything settles within n rounds. A value that still grows after that lies beyond such a loop, so set it to infinity. Keep going, up to 3n rounds, so that infinity reaches every village it can.

## Writing The Solution

Read the input, call `mostCash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-cash-never-below-zero-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: answering `-2` for any gaining loop, even one with no way to village `n`.

**A floor on the money changes which roads are open, not the idea of relaxing them.**
