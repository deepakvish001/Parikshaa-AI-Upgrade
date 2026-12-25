## Problem

**Erase one digit so that the remainder by `k` is as small as possible.**

```text
Input   Output
70415   5 2
13
```

For 70415 and `k = 13` the five results leave 12, 5, 8, 12 and 8. The smallest is 5, got by erasing position 2.

## Understand The Problem

- `s` can be far longer than any number type, so it stays a string.
- A result may start with zeros; its value is what the digits say.
- The position of the erased digit counts from 1.

> **Note:** `(a · b + c) mod k` can be worked out from the remainders of `a`, `b` and `c`, so big values never appear.

## Coming Up With The Solution

### Example 1: a three digit bill

Take 527 and `k = 6`. Erasing 5 leaves 27 with remainder 3. Erasing 2 leaves 57 with remainder 3. Erasing 7 leaves 52 with remainder 4. The answer is 3 at position 1.

**Why this example?** Two positions tie, so the smaller position matters.

### Brute force

Build each shorter string and read it digit by digit. With 200000 digits that is about 40 billion steps.

### Optimal

Reading left to right, the remainder updates as `r = (r · 10 + d) mod k`, because `x · 10 + d` and `r · 10 + d` differ by a multiple of `k`. Erasing position `i` leaves a prefix with remainder `pre` and a suffix of `L` digits with remainder `suf`. The joined number is `prefix · 10^L + suffix`, so its remainder is `(pre · 10^L + suf) mod k`. Find `suf` and `10^L mod k` from the right once, then try every `i` while growing `pre`.

## Writing The Solution

Read the input, call `bestDelete`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shop-bill-delete-one-dig-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the product in 32 bits. Both factors are near 10^7, so the product is near 10^14.

**A digit removed is a prefix glued to a suffix: shift the prefix by the suffix length.**
