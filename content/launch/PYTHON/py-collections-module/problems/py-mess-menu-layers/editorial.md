## Problem

**How do you stack price lists so that the top one wins without copying anything?**

```text
Input          Output
2 9            40
dal 30         20
rice 20        25
NEW            2
PUT dal 40     30
GET dal
GET rice
BASE rice 25
GET rice
COUNT
END
GET dal
```

The new layer holds only dal at 40. Rice is looked up in the base, so it shows 20 and then 25. Two different items are visible. Ending the day removes the layer and dal is 30 again.

## Understand The Problem

- `put` and `off` act on the top layer only.
- A base change is seen at once unless a higher layer covers it.
- A price of zero is a real price.

> **Note:** the base dictionary is shared, never copied.

## Coming Up With The Solution

### Example 1: a festival over a normal day

Take base idli 15. Start a day and set idli to 0. A `GET` gives 0, a real price. Change the base to 18: a `GET` still gives 0, because the top covers it. `off` removes the top entry, and the next `GET` gives 18. A second `off` returns `False`, since the top layer is now empty.

**Why this example?** the zero price and the covered base change are the two places where simple code goes wrong.

### Brute force

Copy all prices into a new dictionary for each day. Lookups are easy, but every day costs the size of the menu, and a later base change never reaches the copies.

### Optimal

A `ChainMap` holds a list of dictionaries and looks them up in order. `new_child()` returns one with an empty dictionary in front, and `parents` returns one without the first. Assigning and deleting work on the first dictionary only, `maps[-1]` is the base, and `len` counts different keys across all of them.

## Writing The Solution

Make one `Menu`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * layers * n) and the extra space is O(layers * n).

Common mistake: testing the price with `or`, which treats 0 as missing.

**For scopes that override one another, chain the dictionaries and do not merge them.**
