## Problem

**How do you edit a label in place with checked positions?**

```text
Input          Output
pune           punecity
agra           gra
4              arg
add A 4 city   no
drop B 0
flip B
drop A 20
```

`pune` has length 4, so `add A 4 city` appends. `drop B 0` turns `agra` into `gra`, `flip B` gives `arg`, and there is no position 20 in `A`.

## Understand The Problem

- There are `length + 1` places to insert but only `length` letters to remove.
- Each label keeps its own text.

> **Note:** after `flip`, positions count from the new front.

## Coming Up With The Solution

### Example 1: a label emptied and filled again

Start with `ok`. `drop 1` leaves `o`. `drop 0` leaves nothing, printed as `-`. `drop 0` again is refused. `add 0 top` fills it with `top`. `flip` gives `pot`, and `add 3 s` gives `pots`.

**Why this example?** the walk touches the empty label, where no position is valid for `drop` but position `0` is valid for `add`.

### Brute force

A `String` cannot change, so make a new one each time: join the part before `pos`, the piece and the part after it with `substring`. It works but copies a lot and is easy to get wrong.

### Optimal

Keep one `StringBuilder` in a `private final` field. For `add`, accept `0 ≤ pos ≤ length` and call `insert`. For `drop`, accept `0 ≤ pos < length` and call `deleteCharAt`. `flip` is just `reverse`. `toString` hands out a copy of the text, so no caller can change the label from outside.

## Writing The Solution

Make one `Label`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(L).

Common mistake: using the same range test for adding and removing, which either refuses an append or crashes on `deleteCharAt`.

**One more place to insert than letters to delete.**
