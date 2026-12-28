## Problem

**Count the memory of the kept keys and values, and the longest length that a given room allows.**

```text
Input          Output
1              1.500000 1.000000 2048
2 4 8 16 2 1
1024 3072
```

A token costs 256 bytes. Two shelves of 3072 places cost 1.5 MB, though only 1024 + 3072 places hold notes, which is 1 MB.

## Understand The Problem

- The 2 stands for the key and the value; forget it and you are wrong by half.
- `kv_heads` may be smaller than the number of query heads; only key-value heads are stored.
- Padding costs memory even though it holds nothing.

> **Note:** The size does not depend on what the tokens say, so a server can do this sum before a request begins.

## Coming Up With The Solution

### Example 1: a tiny model

3 layers, 2 heads, size 4, 8 bits: 2 x 3 x 2 x 4 x 8 = 384 bits, 48 bytes a token. Lengths 5 and 2 reserve 2 x 5 = 10 places, 480 bytes, and use 7 places, 336 bytes.

**Why this example?** It shows the reserved and the used places side by side.

### Brute force

Add the bits layer by layer and request by request. It is quick enough, but the closed form is shorter and shows which factor matters.

### Optimal

Multiply the five factors to get the bits of one token. Multiply by `n` times the largest length for the shelf and by the sum of lengths for the used part. Turn the room into bits and use whole-number division by `n` tokens.

## Writing The Solution

Read the input, call `shelf_size`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Rounding the last answer to the nearest number. A length of 1365.6 tokens means 1365: the next token has no place.

**Bits per token first; everything else is one multiplication or one division.**
