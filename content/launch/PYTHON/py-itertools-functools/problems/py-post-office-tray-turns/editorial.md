## Problem

**Which letters sit in a given window of the order made by taking one letter from each tray in turn?**

```text
Input        Output
3 0 5        11 21 31 12 22
2 11 12
3 21 22 23
2 31 32
```

The first round gives 11, 21 and 31, the second 12, 22 and 32, the third only 23. The window starts at the beginning and holds five letters.

## Understand The Problem

- Each tray is an iterator: it has no `len`, no index, and can be read only once.
- `skip` counts letters of the merged order, not rounds.
- A code of `0` is a real letter.

> **Note:** the second number given to `islice` is where to stop, not how many to take.

## Coming Up With The Solution

### Example 1: trays of different length

Take the trays `4`, then `0 6 7`. The rounds are `(4, 0)`, `(None, 6)` and `(None, 7)`. Flattening gives `4 0 None 6 None 7`. Removing only the `None` entries gives `4 0 6 7`. With `skip = 1` and `take = 2` the answer is `0 6`.

**Why this example?** it shows both a gap from a short tray and a letter with code zero.

### Brute force

Read all trays into lists, then for row 0, 1, 2 and so on take from every tray that is long enough, and slice the result. It is correct, but builds the whole order even when two letters are wanted.

### Optimal

The rounds are exactly what `zip_longest(*trays)` produces: it keeps going until the longest tray ends and puts `None` where a tray has run out. `chain.from_iterable` turns the stream of rounds into a stream of codes without building lists. A generator drops the `None` gaps, and `islice(order, skip, skip + take)` walks past `skip` letters and stops after `take` more.

## Writing The Solution

Read the input, call `round_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * longest) and the extra space is O(k).

Common mistake: writing `if code` to drop the gaps. It also drops the code `0`.

**Rounds come from zip_longest, one stream from chain, a window from islice.**
