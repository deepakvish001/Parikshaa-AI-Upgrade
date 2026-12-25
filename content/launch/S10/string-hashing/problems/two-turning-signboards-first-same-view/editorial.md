## Problem

**Find the first second at which the two turning windows show the same text.**

```text
Input   Output
3 4 2   7
abc
cabb
```

At second 7 the starts are 1 in the first ring and 3 in the second, and both windows read `bc`. At every earlier second the two texts differ.

## Understand The Problem

- Both rings move one letter a second, so the starts are `t mod n` and `t mod m`.
- A window may run past the end of its ring and continue from the front.
- The answer can be near `n·m`, about `4·10^10`.

> **Note:** Use 64-bit for the time.

## Coming Up With The Solution

### Example 1: rings of lengths 3 and 5

Let the matching pair be start 2 in the first ring and start 4 in the second. We need `t = 2 + 3k` with `t mod 5 = 4`. Trying `k = 0, 1, 2, 3, 4` gives `t = 2, 5, 8, 11, 14`, and 14 is the first with remainder 4. The formula finds this `k` without trying.

**Why this example?** It shows that each pair of starts has one first meeting time.

### Brute force

Try each second in turn. With lengths 200000 and 199999 that is up to `4·10^10` seconds.

### Optimal

Hash every circular window of both rings by doubling each ring. A time with starts `i` and `j` exists only when `i` and `j` have the same remainder by `g = gcd(n, m)`. Then `t = i + n·k`, and dividing by `g` gives `k = (j div g - i div g)·inv(n/g)` mod `m/g`. Give each start the key `(x div g)·inv(n/g)`. Then `k` is the distance from the key of `i` forward to the key of `j`. Keep the keys of each hash group sorted, and for each `i` binary search the next key, wrapping round.

## Writing The Solution

Read the input, call `firstMatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-turning-signboards-first-s-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: trying all pairs of equal windows. With many equal windows that is `10^10` pairs.

**When two cycles must agree, fix one side and ask for the nearest partner on the other.**
