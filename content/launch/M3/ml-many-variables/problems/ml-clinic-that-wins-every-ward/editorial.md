## Problem

**Compare two clinics by their overall rates and again on one common mix of wards, and tell if the better one changes.**

```text
Input   Output
1       0.500000 0.700000 0.650000 0.550000 1
2
10 40
9 16
40 10
32 3
```

A is better in both wards, but 40 of its 50 patients lie in the hard ward. Overall it has 0.5 against 0.7; on the common mix 0.65 against 0.55.

## Understand The Problem

- An overall rate is also a weighted mean of ward rates, with the clinic's own patient counts as weights.
- The mix rate uses the same weights for both, so only the ward rates differ.
- A ward that one clinic never saw has no rate there, so it cannot be used.

> **Note:** The mix rate is right only if the ward explains who gets the hard cases. If patients differ inside a ward too, the comparison is still not fair.

## Coming Up With The Solution

### Example 1: two small wards

A saw 1 and 4 patients, 1 and 1 got well. B saw 4 and 1, and 3 and 0 got well. Overall A has 0.4 and B 0.6. Each ward holds 5 patients, so A gets (1 + 0.25) / 2 = 0.625 and B (0.75 + 0) / 2 = 0.375.

**Why this example?** With ten patients the turn of the order can be checked by hand.

### Brute force

Go ward by ward, send all patients of both clinics to A and then to B, and add up who would get well. It costs little; the risk is in the rules, not in the time.

### Optimal

One mask keeps the shared wards. The weights are the patients of both clinics there, divided by their sum. Two weighted sums give the mix rates. The flip looks at the two differences: one must be clearly positive and the other clearly negative.

## Writing The Solution

Read the input, call `compare_clinics`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g) and the extra space is O(g).

Common mistake: Giving a missing ward the rate 0, or leaving its patients in the total. Both pull the mix rate down for a ward the clinic never worked in.

**Before you compare two averages, make sure they average over the same mix.**
