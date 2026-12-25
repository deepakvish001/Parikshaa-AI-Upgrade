## Problem

**Count the stretches where both domes hold the same stars with the same counts, and find the longest.**

```text
Input       Output
5           4 3
1 2 3 3 7
2 1 3 4 7
```

Nights 1..2 match, and so do nights 3 and 5 alone. Nights 1..3 also match, so there are 4 stretches and the longest has 3 nights.

## Understand The Problem

- A stretch is matching as a multiset, so order inside it is free.
- Counts matter: two photos of a star on one side need two on the other.
- There can be billions of matching stretches, so the count needs 64 bits.

> **Note:** Running sums turn a question about stretches into a question about two equal values.

## Coming Up With The Solution

### Example 1: a swap inside a longer log

Take East `4 6 6` and West `6 4 6`. With weights w4 and w6, the running difference is w4 - w6, then 0, then 0. The value 0 appears at positions 0, 2 and 3, which gives 3 stretches, the longest of length 3.

**Why this example?** The first night does not match alone, but it matches together with the second one.

### Brute force

Try every first night and grow the stretch, keeping count differences. That is about 2.4 billion steps at 70000 nights.

### Optimal

Give every star a random large weight. Let `D` be the running sum of East weights minus West weights. Stretch `l..r` matches when `D` before `l` equals `D` after `r`, except with a tiny chance of a random clash. Count equal values with a map and keep the first place of each.

## Writing The Solution

Read the input, call `agreeingStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-domes-same-sightings-stret-run]]

The time complexity is O(n) expected and the extra space is O(n).

Common mistake: using the star numbers as weights, or XOR instead of addition. Both make different groups look equal.

**Random weights turn multiset equality into number equality.**
