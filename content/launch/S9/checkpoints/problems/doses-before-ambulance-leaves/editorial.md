## Problem

**Find the latest minute to start mixing so that every dose is ready before the ambulance leaves.**

```text
Input   Output
3 20    9
3 2 4
1 8 5
```

Mixing takes 9 minutes in any order. With the long resting doses first, the last dose is ready 11 minutes after the start, and 20 minus 11 is 9.

## Understand The Problem

- Only the mixing needs the pharmacist. Standing happens on its own.
- First find how many minutes the work needs from its start.
- Subtract that from `D`.

> **Note:** The answer can be 0, which is different from -1.

## Coming Up With The Solution

### Example 1: two doses

Take doses (mix 6, rest 2) and (mix 2, rest 7). Long rest first: the second is ready at 9 and the first at 10. The other way: the first is ready at 8 and the second at 15. So 10 minutes are enough, and with `D = 14` she starts at minute 4.

**Why this example?** The dose that looks quicker to mix is not the point. Its long rest is.

### Brute force

Try all orders and take the best. It is correct, but 100000 doses have far too many orders.

### Optimal

Look at two neighbouring doses A then B, where B rests longer. The mixing of both ends at the same moment in either order, and in this order B is ready after that moment plus its long rest. If we swap them, B is ready earlier, and A is ready at that moment plus its shorter rest. Both are no later than before. So doses with a longer rest always go first. Sort, add the mixing times one by one, keep the largest ready time, and subtract it from `D`.

## Writing The Solution

Read the input, call `latestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:doses-before-ambulance-leaves-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by mix plus rest. The mixing time is paid by everyone, in every order, so it must not decide who goes first.

**Swap two neighbours to find the order, and only then write the sort.**
