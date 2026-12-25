## Problem

**Accept offers so that each laboratory sends as many as it receives and the money minus the tiredness is largest.**

```text
Input    Output
3 6      8
1 2 1
1 2 6
2 1 5
2 3 4
3 2 1
3 1 1
1 3 -2
```

Offers 1 and 2 form a swap that pays 11 and costs 3 to handle, so 8 remains. The swap between laboratories 2 and 3 pays 5, but its extra handling costs 6 and 1.

## Understand The Problem

- Accepted offers form loops, but a laboratory can be on many loops.
- An offer with a negative `w` can still be useful, when it closes a good loop.
- The handling cost depends on all the samples of a laboratory together.

> **Note:** The second sample of a laboratory costs `3h`, more than the first. Growing steps like these are what make the flow model work.

## Coming Up With The Solution

### Example 1: a loss that closes a loop

Take three laboratories with `h` = 1 and offers 1 to 2 for 9, 2 to 3 for 9, and 3 to 1 for minus 5. Accept the two that pay: 18. Laboratory 3 received one too many and laboratory 1 sent one too many. The repair uses the third offer for 5 and three handling steps for 3. The profit is 10.

**Why this example?** The offer that loses money is part of the best answer, so it cannot be thrown away at the start.

### Brute force

Try each set of offers. With 600 offers there are 2 to the power 600 sets.

### Optimal

Accept every offer with `w > 0`. Split each laboratory into a receiving and a sending node. Each accepted offer leaves one unit at the receiver and one hole at the sender. Units travel to holes: a handling step costs `h, 3h, 5h, ...` as parallel edges, a new offer costs `-w`, and undoing an accepted one costs `w`. No cost is negative. So Dijkstra with potentials finds the cheapest repair, unit by unit. A repair always exists, because everything can be undone.

## Writing The Solution

Read the input, call `bestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sample-swaps-with-tired-labs-run]]

The time complexity is O(m · m log m) and the extra space is O(n + m).

Common mistake: Giving the edge number `x` the cost `h · x · x`. The edges must add up to it.

**Take everything that pays, then let a cheapest flow repair the balance.**
