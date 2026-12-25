## Problem

**How do you load a section of stock changes so that one wrong row leaves no trace, yet every attempt is still counted?**

```text
Input               Output
10                  morning ok 2
[csv morning]       noon line 7 qty ValueError
diya,40             evening ok 0
rang,10             tally 2 1 4
[end]               diya 40
[kv noon]           rang 10
item=diya;qty=-15
item=rang;qty=ten
[end]
[csv evening]
[end]
```

`morning` adds 40 diyas and 10 rang. In `noon` the first row is fine but the second has `ten`, so both are dropped. `evening` has no rows and succeeds with 0. The tally is 2 good, 1 failed, 4 rows.

## Understand The Problem

- The check for going below 0 includes the earlier rows of the same section.
- A refused section must not even create a new item.
- `rows` counts the wrong row but nothing after it.

> **Note:** only `pair` and `qty` come from a Python error, so only they use `from`.

## Coming Up With The Solution

### Example 1: two withdrawals in one section

The stock has 6 lamps. A section holds `lamp,-4` and `lamp,-4`. The first row is fine: we note `lamp` as 2 in the side dict, not in `stock`. The second sees 2, would reach -2, and raises `stock` on its line. `finally` counts 1 failed and 2 rows, and `stock` still says 6.

**Why this example?** it needs both the side dict and the look-up in it.

### Brute force

Copy the whole stock, change the copy, and write it back on success. It is correct, but a copy costs as much as the stock is large. With about 20000 items and more than 6000 small sections that is over a hundred million steps, and a deep copy is slower still.

### Optimal

Keep a dict `changed` with only the items this section touches. To read a quantity, look there first, then in `stock`. `stock.update(changed)` after the loop is the single moment the data changes, so an earlier `raise` leaves it untouched. A `finally` block runs on return and on raise: a flag set just before `return` tells it which counter to add.

## Writing The Solution

Read the input, call `load_section`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) and the extra space is O(items).

Common mistake: writing each row into `stock` at once and trying to undo it later; one missed case corrupts the stock.

**Prepare aside, commit once, and count in `finally`.**
