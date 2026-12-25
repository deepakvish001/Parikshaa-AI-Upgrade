## Problem

**How do you answer square, stack, floor and team questions exactly and reply in sorted JSON?**

```text
Input                                                    Output
3                                                        {"left":4,"op":"yard","side":4}
{"op":"yard","tiles":20}                                 {"op":"floor","side":6,"tiles":6}
{"op":"floor","length":12,"width":18}                    {"chance":"1/6","op":"team"}
{"op":"team","guards":2,"porters":2,"size":2,"need":2}
```

A 4 by 4 square leaves 4 tiles, side 6 tiles cover the floor, and one team of six has two guards.

## Understand The Problem

- Every number must stay a whole number.
- "At least" means adding the cases from `need` up to `size`.

> **Note:** `comb(n, k)` is 0 when `k` is larger than `n`, which tells you when no team exists.

## Coming Up With The Solution

### Example 1: a team with at least one guard

Take 1 guard, 3 porters, a team of 2 and need 1. There are 6 teams. Teams with one guard: 1 times 3, that is 3. Teams with two guards: none. So the chance is 3/6, written 1/2.

**Why this example?** it shows the sum over cases and the reduction in one small count.

### Brute force

Binary search for the side and the rows, run Euclid yourself and fill a Pascal triangle up to 200. It is exact, only longer.

### Optimal

`isqrt(tiles)` is the side. For rows, `r(r+1)/2 <= bags` gives `r = (isqrt(8 * bags + 1) - 1) // 2`. `gcd` is the tile side. For a team, sum the products of `comb`, divide with `Fraction`, and use `None` when there is no team, which `json.dumps` writes as `null`.

## Writing The Solution

Read the input, call `answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * size) and the extra space is O(1).

Common mistake: taking `** 0.5` of a number with 30 digits, which loses the last digits.

**Big whole numbers need whole-number functions.**
