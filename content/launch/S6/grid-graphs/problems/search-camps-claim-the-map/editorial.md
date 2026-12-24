## Problem

**Count the squares each camp's party claims when parties start at different minutes.**

```text
Input    Output
1 6 2    3 3
......
1 5 2
1 1 0
```

Camp 2 spreads one square a minute from the left. At minute 2 camp 1 appears at square 5 and takes the three squares on the right.

## Understand The Problem

- The camp number is its place in the input, not the order of starting.
- A square is claimed once, by the earliest arrival.
- Rock stops every party, so some land may stay unclaimed.

> **Note:** Starting minutes can be as large as a billion, so a clock that ticks through every minute would be too slow.

## Coming Up With The Solution

### Example 1: a tie between a walker and a newcomer

Take `....` with camp 1 at square 2 starting at minute 1, and camp 2 at square 1 starting at minute 0. At minute 1 camp 2 reaches square 2 just as camp 1 sets out there. Camp 1 has the smaller number, so it wins, and it then takes squares 3 and 4. The counts are 3 and 1.

**Why this example?** The party already on its way is processed first, yet it must still lose the tie.

### Brute force

Search from each camp on its own and keep the smallest pair of minute and camp number on each square. With 10000 camps this is up to a billion steps.

### Optimal

Keep the squares claimed in the last minute as the frontier. Move the clock by one, or jump straight to the next start when the frontier is empty. First spread the frontier to free land, then add the camps that start now. If a square already claimed in this very minute gets a smaller camp number, replace the owner. At the end count the owners. Each square joins the frontier once.

## Writing The Solution

Read the input, call `claimedSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:search-camps-claim-the-map-run]]

The time complexity is O(n · m + k log k) and the extra space is O(n · m + k).

Common mistake: keeping whoever wrote a square first in that minute, so the queue order beats the camp number.

**A clock and one frontier handle sources that wake up late.**
