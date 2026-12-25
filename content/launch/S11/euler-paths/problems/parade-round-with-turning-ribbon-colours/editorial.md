## Problem

**Walk every lane exactly once in a closed round so that the ribbon colour changes on every step, or say it cannot be done.**

```text
Input   Output
7 8     YES
1 2 R   1 2 3 8 5 6 7 4
2 3 B
3 4 R
7 1 B
1 5 R
5 6 B
6 7 R
4 1 B
```

In the first sample square 1 has two red and two blue lanes and every other square has one of each, so a round exists.

## Understand The Problem

- Coming into a square and leaving it uses one red and one blue lane.
- The rule also links the last lane with the first one.
- Lanes must all be joined, but empty squares do not count.

> **Note:** Even degrees are not enough here; the two colours must be equal at every square.

## Coming Up With The Solution

### Example 1: two small loops at one square

Take two loops at square 1: a red and a blue lane to square 2, and a red and a blue lane to square 3. Pairing at square 1 may give two loops of length 2. Swapping partners at square 1 pairs the red lane to 2 with the blue lane to 3, and the two loops become one round of four lanes.

**Why this example?** It shows that a correct pairing can still need a repair.

### Brute force

Try all orders of the lanes that keep changing colour. The number of choices grows exponentially.

### Optimal

First count colours at each square; unequal counts mean NO. Otherwise match each red lane end with a blue one at the same square. Every lane end now has one partner, so following lanes and partners gives closed loops whose colours alternate. Keep the loop of each lane in a disjoint set. At every square, if two pairs belong to different loops, exchange their blue partners: the colours still alternate and the two loops become one. If one loop remains, walk it. If not, the lanes are not connected.

## Writing The Solution

Read the input, call `alternatingRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parade-round-with-turning-ribb-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: stopping after the pairing, or walking greedily and giving up when stuck although other loops could be inserted.

**Balance gives loops, and swapping partners glues them.**
