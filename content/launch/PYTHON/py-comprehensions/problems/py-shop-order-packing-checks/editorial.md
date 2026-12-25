## Problem

**How do you ask "every item?" and "any item?" with as few calls as possible?**

```text
Input     Output
3 2       NO 2 YES 3
1 0 1     YES 2 YES 1
0 0 1
3 1 2 3
2 3 1
```

Order 1 is items 1, 2, 3. Item 2 is missing, so `can_pack` answers `NO` after two calls. Only item 3 is loose, so `needs_bag` needs three calls.

## Understand The Problem

- `can_pack` stops at the first missing item.
- `needs_bag` stops at the first loose item.
- An empty order is not packable and needs no bag.

> **Note:** the calls are part of the output, so a right `YES` with too many calls is still wrong.

## Coming Up With The Solution

### Example 1: stopping early

Take an order of codes 5, 5, 8 where code 5 is in stock and loose but 8 is missing. `can_pack` asks 5, then 5 again, then 8, and answers `False` after three calls. `needs_bag` asks 5 once, gets `True` and stops.

**Why this example?** the two questions stop at different places in the same order.

### Brute force

Write a loop with a flag, count and `break`. It is correct and costs one call per item at most. It takes six lines for what one line can say.

### Optimal

`all` returns `False` at the first false value and `any` returns `True` at the first true value. With a generator expression the next call happens only when it is asked for, so nothing extra is called. Square brackets would build the whole list first. One trap stays: `all` over nothing is `True`, so the empty order needs its own test, `len(order) > 0`.

## Writing The Solution

Read the input, call `can_pack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total) and the extra space is O(1).

Common mistake: putting square brackets inside `all`; the answer looks right but every item is fetched.

**Let `any` and `all` read a generator, and decide yourself what empty means.**
