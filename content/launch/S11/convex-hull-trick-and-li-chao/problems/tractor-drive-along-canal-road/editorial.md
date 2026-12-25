## Problem

**For each farmer find the cheapest tractor, when the drive to the field is billed at the tractor's own hourly rate.**

```text
Input      Output
3 4        150 80 410 350
0 100 10
10 20 30
20 200 5
2 3
11 1
18 40
5 20
```

Farmer 1 at kilometre 2 pays 150 with the tractor at kilometre 0. Farmer 3 has 40 hours of work, so the low rate 5 wins even with its high fee.

## Understand The Problem

- The drive takes `|x[i] - p[j]|` hours and is billed like work.
- Every farmer is answered alone.
- The same tractor may be the best for many farmers.

> **Note:** The absolute value is the only thing that stops the cost from being a plain line. It disappears once you know which side the tractor is on.

## Coming Up With The Solution

### Example 1: one road, both sides

A tractor at km 2 with fee 6 and rate 3, and a farmer at km 7 with 4 hours. The line is `(6 - 6) + 3 * t` with `t = 4 + 7 = 11`, so 33. Directly: `6 + 3 * (4 + 5) = 33`. Both ways agree.

**Why this example?** It shows that the position moves into the intercept, and the farmer's place moves into the query point.

### Brute force

Try every tractor for every farmer. With 20000 of each this is 400 million cost calculations, too slow.

### Optimal

For tractors with `x ≤ p` the cost is `(fee - rate*x) + rate*(h + p)`. So each tractor is a line with slope `rate`, and the farmer asks at `t = h + p`. Sort both by position. Walk over the farmers, first add every tractor not after the farmer to a Li Chao tree, then ask at `t`. The tree is built on the sorted query points. For the other side, replace every position by its negative and run the same sweep. The answer is the smaller of the two.

## Writing The Solution

Read the input, call `hireCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tractor-drive-along-canal-road-run]]

The time complexity is O((n + q) log (n + q)) and the extra space is O(n + q).

Common mistake: thinking that only tractors near the field matter. A far tractor with a very low rate and fee can still be the cheapest, and a nearby one can be dear.

**An absolute value often becomes two one-sided sweeps.**
