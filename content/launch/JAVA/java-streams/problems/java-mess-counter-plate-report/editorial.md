## Problem

**For each counter print its number of orders, plates served and the sorted menu of different dishes.**

```text
Input              Output
3                  east 1 1 rice
north 2 roti dal   north 2 4 dal,roti
east 1 rice
north 2 dal dal
```

`north` has the orders `roti dal` and `dal dal`: two orders, four plates, and the menu `dal,roti`. `east` served one plate of `rice`.

## Understand The Problem

- `orders` counts records, `plates` counts dishes with repeats, `menu` counts each dish once.
- An order with no dishes still counts as an order.
- Counters come in alphabetical order.

> **Note:** flattening before grouping loses every order that has nothing inside.

## Coming Up With The Solution

### Example 1: an empty order in the mix

Orders `top 0`, `top 2 jam bun`, `top 1 bun`. The group `top` holds three records. Flattening gives `jam, bun, bun`: three plates. Distinct and sorted gives `bun,jam`.

**Why this example?** all three numbers come out different in meaning from one group.

### Brute force

For each counter walk all orders again. With 20000 counters that is 400 million checks.

### Optimal

`groupingBy` with `TreeMap::new` keeps the counters sorted and gives each one its list of orders, so the size of the list is `orders`. `flatMap` turns the lists of dishes inside that group into one stream; its length is `plates`. `distinct().sorted()` and `joining(",")` make the menu, and an empty text becomes `-`.

## Writing The Solution

Read the input, call `counterReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T log T) and the extra space is O(T).

Common mistake: calling `flatMap` on all orders first and grouping the dishes afterwards, which makes a counter with only empty orders vanish.

**Group the records first, flatten inside each group.**
