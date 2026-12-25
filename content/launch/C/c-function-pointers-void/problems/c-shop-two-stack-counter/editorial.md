## Problem

**How do you build one stack in C that stores any item type and stays fast and safe while it grows?**

```text
Input              Output
7                  1
p 40               1
b basmatirice 25   2
p 15               15 basmatirice 25
t                  15
P                  2
E                  basmatirice 25
B                  40
                   basmatirice 25
```

In sample 1 the command `E` pushes the box that is already on top, so the pile holds two equal boxes until `B` removes one.

## Understand The Problem

- The stack knows only the item size.
- `D` and `E` pass an address that lies inside the stack.
- A pile can grow to 60000 items of 56 bytes.

> **Note:** a push copies bytes, so later changes to the source do not matter.

## Coming Up With The Solution

### Example 1: a full stack copies itself

Let the room be 4 and hold 4 items, and copy the top. A new block for 8 items is taken. The 4 old items move into it. Now the item is read from its old address, which is still alive, and written as the fifth. Only then is the old block freed. With `realloc` first, the old address could already be gone when it is read.

**Why this example?** the order of the three steps is what makes the self copy safe.

### Brute force

On each push take a block for exactly one more item and copy everything. With 60000 boxes this copies about a hundred billion bytes.

### Optimal

Store `size` at the start and use `data + i * size` for item `i`. When `len` reaches `cap`, take a block of twice the capacity, copy the old items, copy the new item, then free the old block. Because the capacity doubles, all the copying over all pushes is a small multiple of the final size. Pop lowers `len` and copies out; peek returns an address or `NULL`.

## Writing The Solution

Read the input, call `stackPush`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * size) and the extra space is O(q * size).

Common mistake: calling `realloc` and then reading from `item`, which pointed into the block that just moved.

**Grow by a factor, and do not free what you are still reading.**
