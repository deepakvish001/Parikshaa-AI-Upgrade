## Problem

**How can the program sell different plates while it knows only the interface `Plate`?**

```text
Input          Output
6              1 35
order roti 6   2 24
order chai 2   47
ghee 1         no ghee
ghee 2         no item
order dosa 1   47
bill 1
```

Six rotis cost 35 because one is free. Ghee adds 12 to that plate. Chai refuses ghee, and `dosa` gives `null`, so no token is used.

## Understand The Problem

- A token belongs to one plate, and ghee changes only that plate.
- `null` from the factory means the order is not accepted and no number is used up.

> **Note:** a free roti still gets ghee.

## Coming Up With The Solution

### Example 1: two equal orders

Order `rice 2` twice: tokens 1 and 2, each 60. Ask ghee on token 2: it becomes 72. Token 1 is still 60. A factory that returned one shared object for `rice 2` would show 72 for both.

**Why this example?** equal orders must still be separate objects.

### Brute force

Keep a list of ghee charges in each plate and add them up whenever the price is asked. With 100000 commands on one plate that is billions of additions, far too slow.

### Optimal

Put what is common in an abstract class: a `price` field, the ghee charge for this order, and the two methods. Each kind only passes its own two numbers to the constructor. Chai passes a charge of 0, so `ghee()` returns `false`. `Counter.make` switches on the word and returns a **new** object, or `null`. The driver never names `Roti` or `Rice`.

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping one ready object per kind to save memory; the plates then share their price.

**A factory chooses the class in one place, and every call builds a fresh object.**
