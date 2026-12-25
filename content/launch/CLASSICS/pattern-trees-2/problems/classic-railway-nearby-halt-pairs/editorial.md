## Problem

**Count the pairs of halts whose route has at most `d` sections.**

```text
Input   Output
6 3     1
2 3
4 5
0 6
0 0
0 0
0 0
```

Halts 4 and 5 meet at station 2 after one section each, 2 in all. Halt 6 is on the other side of junction 1, 4 sections from both, so only one pair counts.

## Understand The Problem

- `left[i]` and `right[i]` are the stations one section further out from station `i`.
- A halt has both of them `0`; junction 1 with one line is not a halt.
- A pair is counted once, whichever halt you name first.

> **Note:** `d` is at most 10, so only very short distances need to be remembered.

## Coming Up With The Solution

### Example 1: two halts on one side and one on the other

Take station 1 with stations 2 and 3, where 2 has two halts below it and 3 is a halt, and d = 3. At station 2 the two halts give 0 + 0 + 2 = 2 sections, one pair. At station 1 the left side has 2 halts at distance 1 and the right has 1 halt at distance 0, so each route is 1 + 0 + 2 = 3. Two more pairs, three in all.

**Why this example?** Each pair appears at one station only, the one where its route turns.

### Brute force

Start from each halt, spread over the railway and count halts within d. With 50000 halts and 100000 stations this is billions of steps.

### Optimal

Go from station n down to 1, so both next stations are ready. `far[node][k]` is the number of halts k sections below. A halt has one at 0. Another station shifts the counts of its sides by one. Before moving on, multiply the left count at `a` by the right count at `b` for all `a + b + 2 ≤ d`, and add it to the answer. Distances of `d` or more are dropped, because they can never pair.

## Writing The Solution

Read the input, call `leafPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-nearby-halt-pa-run]]

The time complexity is O(n · d^2) and the extra space is O(n · d).

Common mistake: forgetting the two sections that join the turning station to its two sides, and testing `a + b ≤ d`.

**Count a pair at the station where its route turns.**
