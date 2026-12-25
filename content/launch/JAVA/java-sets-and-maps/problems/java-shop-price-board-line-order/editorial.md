## Problem

**How do you keep a board where a price change keeps the line, but renewing moves it to the bottom?**

```text
Input          Output
5              tea=10 gur=40 soap=25
post tea 10    40
post gur 40
post soap 25
top 3
price gur
```

Tea, gur and soap were posted in that order, so `top 3` lists them so.

## Understand The Problem

- A line belongs to an item; a second `post` is only a new price.
- The record never loses an item and never moves one.
- `drop` then `post` is a new line at the bottom.

> **Note:** the two orders are different, so they need two structures.

## Coming Up With The Solution

### Example 1: a price change and a renewal

Post rice 5, then dal 8, then rice 6. The map still reads rice=6, dal=8, because rice was already a key. Now `renew rice`: `remove` takes rice out and returns 6, and `put` adds it as a new key, so the board is dal=8, rice=6. The set of items ever posted still reads rice, dal.

**Why this example?** it shows the one case where `put` moves a key: when the key was removed first.

### Brute force

Keep the lines in an `ArrayList` and search for the item in every command. With `30000` lines and `30000` commands that is about `10^9` comparisons, too slow.

### Optimal

`LinkedHashMap` is a `HashMap` whose entries are also chained in the order the keys were inserted. So finding, changing and removing take constant time, and walking `entrySet()` goes from the top line down; stop after `k`. `put` on an existing key only replaces the value. For `renew`, `remove` and then `put`. `LinkedHashSet` keeps the record the same way, and `add` on an item it already has does nothing.

## Writing The Solution

Make one `PriceBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `renew` as `board.put(item, board.get(item))`, which moves nothing.

**In a linked map, re-put keeps the place; remove and put gives a new one.**
