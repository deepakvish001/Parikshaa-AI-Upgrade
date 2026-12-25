## Problem

**Choose and order the treatments, with one treatment made instant, to save the most health points before the boat leaves.**

```text
Input     Output
4 6       144
4 50 3
3 40 5
6 100 1
2 10 1
```

In sample 1 the boat leaves at minute 6. Animal 3 is worth the most and would take all six minutes. Giving it the shot reaches only 142, with animal 1 and then animal 4. Giving the shot to animal 1 and treating animal 3 normally gives 50 + 94 = 144.

## Understand The Problem

- Only the minute at which a treatment ends changes its value.
- The instant animal is best treated at minute 0, where it gives its full `v_i`.
- Leaving an animal out is always allowed, so no term is ever forced to be negative.

> **Note:** The order of treatment matters, so a plain knapsack over the input order is wrong.

## Coming Up With The Solution

### Example 1: two neighbours in the order

Take animals with (t, d) = (6, 1) and (2, 10). Doing the long one first costs 1·6 + 10·8 = 86 points. Doing the short one first costs 10·2 + 1·8 = 28 points.

**Why this example?** The extra cost of a before b is t_a·d_b, and of b before a is t_b·d_a. Comparing these two gives the order.

### Brute force

Try every set, every order and every place for the shot. Already 15 animals give more than 10^12 orders.

### Optimal

Sort the animals by `t / d`, with `d = 0` at the end. This order is best for every chosen set. Now keep two arrays by finishing minute: shot unused and shot used. For each animal, either skip it, treat it normally and move from minute `x - t` to `x` with gain `v - d·x`, or give it the shot and stay at minute `x` with gain `v`.

## Writing The Solution

Read the input, call `mostSaved`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flooded-farm-one-quick-shot-run]]

The time complexity is O(n log n + n · T) and the extra space is O(T).

Common mistake: Planning without the shot and adding it afterwards. The shot changes which animals are worth their time.

**When order matters in a knapsack, find the order first by swapping two neighbours.**
