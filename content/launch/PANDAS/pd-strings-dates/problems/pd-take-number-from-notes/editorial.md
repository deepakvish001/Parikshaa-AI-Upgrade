## Problem

**Which is the largest number written after `TK`, and how many names have none?**

```text
Input                   Output
1                       5 0
3 TK3_good TK5 TK2_NG
```

The three names give 3, 5 and 2 after `TK`, so the answer is 5, and no name is left without a take.

## Understand The Problem

- Only the digits that stand right after capital `TK` count.
- A name without them must be counted, not treated as take 0.

> **Note:** take 0 is a real take.

## Coming Up With The Solution

### Example 1: a camera number in front

Take `cam7_TK12`, `TK8` and `pickup_4`. The pattern `TK(\d+)` gives `12`, `8` and a missing value; the `7` and the `4` are never picked. One value is missing, so the count is 1. As integers, 12 is larger than 8.

**Why this example?** every name holds a number, yet only two hold a take.

### Brute force

Scan each name letter by letter for `TK` and then collect digits with a loop. It is fast enough, but it is long and easy to get wrong at the end of a name.

### Optimal

`str.extract` looks for the pattern in every text and returns what the brackets caught. With `expand=False` and one group you get a single column. Texts without a match become missing values, so `isna().sum()` is the count asked for. Drop them, change the rest with `astype(int)` and take `max`; if nothing is left, return `None`.

## Writing The Solution

Read the input, call `take_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: taking `max` of the text values, where `8` beats `12`.

**Extract exactly the part you want, then give it the right type.**
