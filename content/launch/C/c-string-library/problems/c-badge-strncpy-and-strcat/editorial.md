## Problem

**Put the first `w` characters of name, dash and department into a buffer of `w + 1` bytes.**

```text
Input            Output
2                [Kiran-sound]
20 Kiran sound   [Farah-lig]
9 Farah light
```

`Kiran-sound` has 11 characters and fits in 20. `Farah-light` also has 11, so with `w` equal to 9 the last two are dropped.

## Understand The Problem

- One byte of the buffer is for the `\0`.
- The cut may fall inside the name, after the dash, or inside the department.

> **Note:** none of the library calls knows how big the buffer is.

## Coming Up With The Solution

### Example 1: a name that fills the badge

Let `w` be 3 and the name `Asha`. `strncpy` copies `A`, `s`, `h` and stops without a `\0`, so `badge[3] = '\0'` is written by hand. The room left is `3 - 3`, which is zero, so both appends add nothing. The badge is `Ash`.

**Why this example?** it is the case where the string would have no end.

### Brute force

Place characters one by one, first from the name, then the dash, then the department, and stop at `w`. It is correct and needs no library at all.

### Optimal

Copy at most `w` characters of the name and set `badge[w]` to `\0`. Now `strlen(badge)` is safe, and `w - strlen(badge)` is the number of free places. Append the dash with `strncat` and that limit, then work out the free places again and append the department. `strncat` always writes its own `\0` after what it adds, and the limit counts only the added characters, so nothing goes past byte `w`.

## Writing The Solution

Read the input, call `make_badge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * 100) and the extra space is O(1).

Common mistake: passing `w` as the limit of `strncat`, as if it were the size of the buffer.

**`strncpy` may not terminate, and the limit of `strncat` is the room left, not the buffer size.**
