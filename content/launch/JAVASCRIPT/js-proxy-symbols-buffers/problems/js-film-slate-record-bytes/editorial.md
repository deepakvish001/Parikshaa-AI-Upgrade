## Problem

**How do you give named, live access to fixed records inside one buffer, and loop over the used ones?**

```text
Input              Output
2 5                258
SET 1 scene 258    258
SET 1 frames 258   1
SET 1 take 1       1 2 1 0 2 1 0 0
BYTES 1            258:1
LIST
```

The number `258` is stored in two different orders, and only the bytes show the difference. The loop yields slot `1` alone because slot `0` has take `0`.

## Understand The Problem

- The driver's `Uint8Array` and your view see the same memory.
- A field's width decides how a big number wraps.

> **Note:** a `Uint16Array` uses the byte order of the machine; a `DataView` uses the order you ask for.

## Coming Up With The Solution

### Example 1: a byte poked from outside

Take one slot. Poke byte `4` to `1` and byte `5` to `2`. Read low byte first, `frames` is `1 + 2 * 256 = 513`. Then `SET take 257` keeps `1`, so the loop now yields the slot.

**Why this example?** the record was never copied, so the outside write is visible at once.

### Brute force

Build each number from single bytes of a `Uint8Array` with multiplication, remainders and a special case for the sign. It works but every field needs its own careful code.

### Optimal

Keep one `DataView` and a small table of offset, type and byte order for each field. `record(i)` returns a proxy: `get` and `set` look up the table, `set` returns `false` for other names, and `ownKeys` with `getOwnPropertyDescriptor` lets `JSON.stringify` see the fields. The iterator is a generator that skips slots with take `0`.

## Writing The Solution

Make one `TakeLog`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: forgetting the flag, so every field is read high byte first. The values look right through your class, and only the bytes are wrong.

**Say the byte order every time the bytes matter.**
