## Problem

**How do you unpack a row that may be short or have blanks?**

```text
Input                  Output
2                      meena 214 19 1 trunk
4 meena 214 19 trunk   sonu 100 21 0
1 sonu
```

A full row keeps its values and lists one bag. A row with only a name gets room `100`, hour `21` and no bags.

## Understand The Problem

- A blank is `undefined`, and a short row is missing the same places.
- `0` is a value, not a blank.

> **Note:** blanks keep their place, so the values after them do not move.

## Coming Up With The Solution

### Example 1: a row with a gap

Take `["tara", undefined, 0, "bat", "kit"]`. The first name gets `tara`. The second is `undefined`, so `room` takes `100`. The third is `0`, a real value, so `hour` is `0`. The rest element collects `bat` and `kit`.

**Why this example?** it has one blank and one zero, which must be treated differently.

### Brute force

Test `row.length` and compare each of the three places with `undefined`, then push the other items in a loop. It is many lines for one idea.

### Optimal

`const [name = "guest", room = 100, hour = 21, ...bags] = row` does it all. A default applies only for `undefined`, and the rest element is always an array, empty when nothing is left.

## Writing The Solution

Read the input, call `readEntry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: writing `hour || 21`, which turns midnight into nine at night.

**Defaults are for `undefined` only.**
