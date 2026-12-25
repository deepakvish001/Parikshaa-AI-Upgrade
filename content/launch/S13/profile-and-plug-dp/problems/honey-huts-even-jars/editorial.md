## Problem

**Build roads at the lowest price so that each group of huts has an even number of jars.**

```text
Input   Output
2 3     13
3 2 1
4 1 5
4 6
7 3
2 8 5
```

The odd huts are those with 3, 1, 1 and 5 jars. Joining 3 with 1 along the upper row costs 10, and joining 1 with 5 costs 3. That is 13.

## Understand The Problem

- Only odd or even matters, not the number of jars.
- A price of `-1` means there is no road at that place.
- If all huts are even, the answer is `0`.

> **Note:** The farm is narrow, so we can go over it hut by hut and remember only the border.

## Coming Up With The Solution

### Example 1: an odd centre

Take a hut with 1 jar and three neighbours with 1 jar each. All roads cost 1. The three roads to the centre make one group of 4 jars, for 3. The centre has three roads and an odd number of jars.

**Why this example?** It shows that a hut may need more than two roads.

### Brute force

Try each set of roads. The largest farm has over 800 roads, so this never ends.

### Optimal

Take a cheapest plan without cycles. If a road has an even total on both sides, remove it. Now each road has an odd total on both sides, and counting at one hut gives: its number of roads is odd exactly when its jars are odd. In the other direction, any plan with this rule is good, because the number of road ends in a group is even. So a state is one bit for each road that crosses the border. At each hut the parity leaves two choices.

## Writing The Solution

Read the input, call `roadCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-huts-even-jars-run]]

The time complexity is O(n · m · 2^m) and the extra space is O(2^m).

Common mistake: storing the groups in the state. It works, but there are far too many states.

**Before you store connectivity, ask if a rule at each vertex says the same.**
