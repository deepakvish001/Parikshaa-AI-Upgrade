## Problem

**Merge two fixed orders on one scale, paying for each change of truck, so every lot is on time and the end is earliest.**

```text
Input   Output
2 2 1   10
2 2
3 12
3 1
7 20
```

Staying with onions first makes potato lot 1 end at 8, after 7. Going onion, potato, potato, onion ends at 10.

## Understand The Problem

- Each truck keeps its own order.
- Cleaning counts before the next lot, so it can make a lot late.
- The first lot is free.

> **Note:** An earlier finish is never worse for the same counts and the same last truck.

## Coming Up With The Solution

### Example 1: a late urgent lot

Take one onion lot of 2 minutes with cut-off 20 and one potato lot of 3 minutes with cut-off 3, with 4 minutes of cleaning. Onion first makes the potato lot end at 9, too late. Potato first ends at 3, then cleaning ends at 7 and the onion lot at 9.

**Why this example?** It shows that the order of the first choice matters.

### Brute force

Mixing two orders of 1000 lots has far more than 10^500 ways.

### Optimal

Let `onion[i][j]` be the earliest finish after `i` onion and `j` potato lots when the last one was onion, and `potato[i][j]` likewise. The onion value comes from the onion value of `i-1` directly, or the potato value plus `s`. Add the lot's minutes and reject it past the cut-off. The potato value is the same with the other truck. Only the previous row is needed. The answer is the smaller of the two final values.

## Writing The Solution

Read the input, call `cleanFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-trucks-one-pan-cleaning-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping one value per pair of counts. A slightly later state on the right truck can avoid a cleaning later.

**If switching costs something, the last side belongs in the state.**
