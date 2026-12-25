## Problem

**Count the ways to reach thickness w with unlimited sections, where order does not matter.**

```text
Input   Output
6 2     2
2 3
```

With sections of 2 and 3 mm, thickness 6 is three of 2, or two of 3. So the answer is 2.

## Understand The Problem

- A mix is only the number of sections of each kind.
- Every kind may be used zero times or many times.
- All thicknesses are different, so no two kinds look alike.

> **Note:** The dangerous part is double counting. The same sections sewn in another order are still one mix.

## Coming Up With The Solution

### Example 1: two thin kinds

Take thickness 4 with kinds 1 and 2. With kind 1 alone every thickness has 1 mix. Adding kind 2, thickness 2 gets 2 mixes, thickness 3 gets 2, and thickness 4 gets 3: 1111, 112 and 22.

**Why this example?** It is small enough to list all mixes by hand, and 112 shows one mix that could be sewn in three orders.

### Brute force

Choose a count for kind 1, then for kind 2, and so on, and keep the choices that add up to w. With 100 thin kinds the number of choices is astronomically large.

### Optimal

Let `dp[x]` count the mixes of thickness `x` using only the kinds handled so far. A new kind of thickness `s` splits the mixes into those without it, already in `dp[x]`, and those with at least one of it, which are `dp[x - s]` with one more section. Walk `x` upwards so that `dp[x - s]` may already use the new kind. Take the remainder each time.

## Writing The Solution

Read the input, call `countMixes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:binding-spine-section-mixes-co-run]]

The time complexity is O(n · w) and the extra space is O(w).

Common mistake: putting the thickness loop outside. Then the count is of sewing orders, not of mixes.

**Fix the order of the kinds, and every mix is built in exactly one way.**
