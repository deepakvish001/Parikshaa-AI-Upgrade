## Problem

**How does one class use two `default` methods that have the same name?**

```text
Input        Output
10 2 4 5 4   METRO+BUS
1 1          METRO 14 14
1 5          29
3 2
2
```

The fare tables are `10 + 2 * km` and `4 + 5 * km`. The 1 km ride costs 9 by bus, the 5 km ride costs 20 by metro, and the question about 2 km shows 14 twice without charging.

## Understand The Problem

- Both interfaces define `fare` and `line`, so the class does not compile until it overrides both.
- A query of kind `3` only looks; only kind `1` changes the total.

> **Note:** a `Metro` variable that holds a `SmartCard` still runs the card's override.

## Coming Up With The Solution

### Example 1: a tie at 4 km

Take the tables `6 + 1 * km` and `2 + 2 * km`. For 4 km the metro asks 10 and the bus 10, so the card charges 10 and names `METRO`. For 2 km the metro asks 8 and the bus 6, so it charges 6 and names `BUS`. A total query now gives 16.

**Why this example?** it shows both sides of the comparison, and the tie rule.

### Brute force

Keep a list of all fares and add it up at every total query. With 100000 rides and 50000 totals, that is about five billion additions.

### Optimal

When two interfaces give the same default method, Java picks neither. The class must override it, and may reach each old version with the interface's name: `Metro.super.fare(km)` and `Bus.super.fare(km)`. The override of `fare` returns the smaller one and changes nothing. `ride` adds that fare to a `long` field, and `total` returns the field.

## Writing The Solution

Make one `SmartCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: adding the money inside `fare`. The questions of kind `3` call `fare` too, so they would be charged.

**A clash of defaults is settled by the class, with `X.super.m()` to pick a side.**
