## Problem

**How do you keep a small shelf where items can jump to either end and the front one leaves first?**

```text
Input    Output
2 6      soap rice
S soap
S milk
S soap
S rice
P
C milk
```

Soap and milk are sold, then soap again, so the order is milk, soap. Rice is new and makes three items, so milk leaves and the print shows soap rice.

## Understand The Problem

- A sale of an item already there only moves it; nothing is removed.
- A complaint about a missing item does nothing.
- Only a new item can make the shelf too full.

> **Note:** the order is the order of the last moves, not the order in which items first arrived.

## Coming Up With The Solution

### Example 1: three items on a shelf of two

Take `k = 2`. Sell pen, then ink: the shelf is `pen ink`. A complaint about ink gives `ink pen`. Now sell gum. It is added at the back, giving three items, so the front one, ink, is removed and the shelf is `pen gum`. Selling pen moves it back: `gum pen`.

**Why this example?** a complaint and then a new item show that the two ends really behave differently.

### Brute force

A list works: `remove` the item and `append` or `insert` it again. Each of these walks the list, which is fine for 50 items and slow for a large shelf.

### Optimal

An `OrderedDict` is a dictionary that remembers an order and lets you change it. `move_to_end` moves a key to the back, or to the front with `last=False`. `popitem(last=False)` removes the front key. Each takes constant time, so only printing depends on the size of the shelf.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: writing `order[item] = True` for an item that exists and expecting it to move; its place stays the same.

**When both lookup and a changeable order are needed, use `OrderedDict`.**
