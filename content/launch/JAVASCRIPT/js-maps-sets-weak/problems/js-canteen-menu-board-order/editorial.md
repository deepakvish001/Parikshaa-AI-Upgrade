## Problem

**How do you keep a board in writing order while prices change and dishes leave and return?**

```text
Input         Output
4             idli:35 dosa:50
put idli 30   end
put dosa 50
put idli 35
show
```

`idli` was written first; its new price does not move it.

## Understand The Problem

- A price change keeps the line.
- A dish put again after `remove` is new.

> **Note:** codes made of digits are the trap for plain objects.

## Coming Up With The Solution

### Example 1: codes 100 and 3

Put `100` and then `3`. A `Map` shows them as written. A plain object shows `3` first, because keys that look like array indexes come first, in number order.

**Why this example?** the two orders differ only for digit codes, so tests with words hide the bug.

### Brute force

Keep an array of pairs, search it to change a price, `splice` to remove. It is correct and fine for 100 dishes, but it is code you have to get right yourself.

### Optimal

A `Map` remembers insertion order. `set` on a key that exists changes the value only. `delete` removes the key completely, so a later `set` appends it. That is exactly the rule of the board, so each method is one line. The first key comes from `keys().next().value`, and spreading the map gives the pairs from top to bottom.

## Writing The Solution

Read the input, call `makeBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + s * d) and the extra space is O(d).

Common mistake: deleting before every `set`, which drags an updated dish to the bottom.

**Updating keeps the place, deleting forgets it.**
