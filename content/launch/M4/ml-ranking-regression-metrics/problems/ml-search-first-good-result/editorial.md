## Problem

**For each k, tell how many searches show a good result in time, and how high the first one stands on average.**

```text
Input       Output
1           0.333333 0.333333
3 5 3       0.666667 0.500000
1 0 0 1 0   1.000000 0.611111
0 0 1 0 0
0 1 0 0 1
1 2 3
```

The first good places are 1, 3 and 2. With k = 1 only the first search counts, so both numbers are 1/3. With k = 3 all count: 1 + 1/3 + 1/2 is 1.8333, and a third of it is 0.6111.

## Understand The Problem

- Places are counted from 1, while array positions start at 0.
- Only the first good result of a row matters.
- `ks` keeps its order in the answer, also when a value repeats.

> **Note:** The hit rate cannot tell place 1 from place 10. The MRR can: it falls from 1 to 0.1.

## Coming Up With The Solution

### Example 1: searching for a kurta

Four searches have their first good result at places 2, none, 5 and 1. With k = 4 the third search is too late. Two of four count, so the hit rate is 0.5. The MRR is (1/2 + 0 + 0 + 1) / 4 = 0.375.

**Why this example?** It has both kinds of zero: a search with nothing good, and one whose good result comes too late.

### Brute force

For each k, walk down every row again until a good result or the end. With 200,000 results and 20 values of k that can be 4 million steps in Python.

### Optimal

The first good place is a fact of the row alone. The place of the largest value finds it for all rows at once, and rows without a 1 get a place beyond every k. A table of places against `ks` then says who counts, and its column means are the answers. A k beyond the row needs no special care.

## Writing The Solution

Read the input, call `first_good`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · m + c · q) and the extra space is O(c · q).

Common mistake: Trusting the place of the largest value for a row of zeros. It says position 0, so the worst searches look perfect.

**Find the first good place once, then only compare it with k.**
