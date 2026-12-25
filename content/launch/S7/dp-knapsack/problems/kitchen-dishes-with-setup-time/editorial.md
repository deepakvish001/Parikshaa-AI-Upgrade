## Problem

**Choose dishes and plate counts that fit in `M` minutes, paying the paste once per dish used, for the most money.**

```text
Input    Output
4 20     275
8 3 50
1 5 60
2 4 40
9 1 25
```

Dish 4 has a long paste but very quick plates, so 9 + 11 minutes give 11 plates and 275 rupees.

## Understand The Problem

- The paste time is paid once for each dish that is cooked.
- A dish may have any number of plates, or none.
- Spare minutes earn nothing.

> **Note:** The first plate of a dish costs more time than the others, so one plain knapsack item cannot describe a dish.

## Coming Up With The Solution

### Example 1: one dish with a paste of 4 minutes

Take 10 minutes, paste 4, plate 2 and pay 10. The first plate needs 6 minutes. The second ends at 8 and the third at 10, so the answer is 30.

**Why this example?** Charging the paste on every plate would allow only one plate here.

### Brute force

For every dish and every time, try each number of plates. With `M` = 10000 and quick plates this is about 5 billion steps.

### Optimal

Keep `best[t]` from the earlier dishes. For the new dish build `use[t]`, the best money in `t` minutes with at least one plate of it. The last plate is either the first one, `best[t - setup - cook] + pay`, or a further one, `use[t - cook] + pay`. Fill `use` upwards, then set each `best[t]` to the larger of itself and `use[t]`.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kitchen-dishes-with-setup-time-run]]

The time complexity is O(n · M) and the extra space is O(M).

Common mistake: splitting a dish into a first plate item and an extra plate item. The extra plates can then be chosen without ever making the paste.

**A one-time cost needs a second state that says the item is already open.**
