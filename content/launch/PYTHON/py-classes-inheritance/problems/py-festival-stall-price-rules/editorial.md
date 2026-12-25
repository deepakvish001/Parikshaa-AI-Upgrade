## Problem

**How can one stall work with any price rule, even one written by somebody else?**

```text
Input              Output
1 5                50
free 3             40
sell 1 10 7        10
also 1 off 30 15   60
quote 1 10 7
rule 1 plain
sell 1 5 2
```

Seven items at 10 with every 3rd free cost 50. The off rule cuts 15 twice and asks 40, so the best of the two is 40. After `rule 1 plain` two items at 5 cost 10, and the total is 60.

## Understand The Problem

- Only real sales are added to `total`, quotes are not.
- A stall's rule may be replaced or wrapped at any time.

> **Note:** the program passes rules of its own class, so checking the type of the rule would fail.

## Coming Up With The Solution

### Example 1: two ways of stacking

Take a plain stall, `price` 20 and `qty` 2. A coupon of 30 first and then `also free 2` asks min(10, 20) = 10. The other order, `also free 2` first and the coupon after it, asks min(40, 20) - 30, which is below 0, so 0.

**Why this example?** it shows that rules wrap each other like layers.

### Brute force

One function with an `if` for every kind of rule, over nested tuples, gives the same answers. But each new rule means editing that function, and a rule from outside cannot be added at all.

### Optimal

This is the strategy idea with composition. The stall has a rule and calls `self.rule.amount`, reading the attribute every time. Python needs no base class: anything with `amount` fits, which is duck typing. `BestOf` is a rule that holds other rules and returns the minimum, so it can be nested. `RULES` turns a word into a class, and calling that class with the numbers builds the object. A call costs time equal to the number of layers, at most about 60.

## Writing The Solution

Make one `Stall`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d) and the extra space is O(n + q).

Common mistake: saving `rule.amount` in `__init__`, so the stall keeps using the old rule after the owner changed it.

**Give an object its behaviour as a part, and call it by name each time.**
