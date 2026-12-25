## Problem

**Choose the order of taking the forts, and the forts for the engines, so that the fewest soldiers are lost.**

```text
Input     Output
4 1       15
3 2 6 9
1 2 3
```

The engine takes fort 4 for nothing. Forts 3 and 1 fall while the weak fort 2 stands, and cost 8 and 5. Fort 2 comes last and costs 2, so 15 in all.

## Understand The Problem

- Only the strongest standing neighbour is paid, not the sum.
- A fort taken with an engine is free, even if strong neighbours stand.
- Unused engines are allowed.

> **Note:** The roads form no loop. So for every road you may freely say which end falls first, and some order of all forts agrees with it.

## Coming Up With The Solution

### Example 1: a weak fort between strong ones

Fort 1 has strength 5, four neighbours have strength 6, and one has 100. If fort 1 pays 6, the four may stand. The giant falls before it and pays 5 for it. The extra loss is 6 + 5 = 11. Paying for the giant would cost 100.

**Why this example?** The best price is neither nothing nor the strongest neighbour. It is a value in the middle.

### Brute force

Try every next fort for every set of taken forts. That is `2^n` sets, hopeless beyond about 20 forts.

### Optimal

Decide each road on its own. For a fort keep two tables over the number of engines: the fort above falls first, or it still stands. Sort the children by strength. If the fort pays `t`, the children up to `t` take the better of their two tables, and the stronger children must fall first. Prefix joins cover the first group and suffix joins the second. If the fort above stands, the price is at least its strength. With an engine the price is zero and all children choose freely.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:desert-forts-fall-in-order-run]]

The time complexity is O(n log n + n · engines²) and the extra space is O(n · engines).

Common mistake: adding the price of the fort above to the price of a child. Only the larger of the two is paid.

**When only the maximum is paid, sort the neighbours and pay for a prefix.**
