## Problem

**Find the shortest stretch of the row from which some gems XOR to `t`, and its start.**

```text
Input       Output
5 6         2 4
4 1 3 2 4
```

Code 6 is made by 2 and 4, which are gems 4 and 5. No single gem is 6, so length 2 is the best possible.

## Understand The Problem

- A stretch works if `t` lies in the XOR span of its codes.
- You may skip any gems inside the stretch.
- A longer stretch never loses a code, so for each right end there is one latest left end that works.

> **Note:** An ordinary XOR basis forgets where its codes came from, so it cannot say how short the stretch can be.

## Coming Up With The Solution

### Example 1: a newer code takes an older place

Take codes 5, 1, 4 and `t` = 4. After gem 1 the basis has 5 at bit 2. Gem 2 puts 1 at bit 0. Gem 3 is 4, which also has bit 2. It is newer, so it takes that place, and 5 is pushed down: 5 XOR 4 = 1. Bit 0 already has a newer 1 from gem 2, so it stays. Now 4 is made by gem 3 alone, a stretch of length 1.

**Why this example?** The ordinary basis would make 4 from 5 and 1, and report the stretch of gems 1 to 3, which is far too long.

### Brute force

From every start, grow the stretch and keep all codes that can be made. With 100000 gems this is far beyond the time limit, even with a basis instead of a set.

### Optimal

Move the right end one gem at a time. Insert the code with its position. At each bit, if the stored code is older, swap: the new code stays and the older one continues downward after XOR. Now the codes with position at least `l` span exactly what the stretch from `l` to the right end spans. So build `t` greedily from the top bit and take the smallest position used. Compare that length with the best, and replace only when strictly shorter, which keeps the earliest start.

## Writing The Solution

Read the input, call `shortestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gem-shelf-shade-short-stretch-run]]

The time complexity is O(30 · n) and the extra space is O(30).

Common mistake: swapping the code but not its position, or keeping the first code of every bit.

**When windows matter, a basis should keep the newest vectors.**
