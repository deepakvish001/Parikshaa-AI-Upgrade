## Problem

**In which order do the parcels go, by beat and then by weight?**

```text
Input      Output
1          12 11 13
3
11 4 500
12 2 100
13 9 300
```

In sample 1 every beat holds one parcel, so only the beat numbers matter: 2, then 4, then 9.

## Understand The Problem

- A smaller beat always comes first, however light or heavy the parcel is.
- Only inside the same beat does the weight matter, and there heavier is first.

> **Note:** the two keys run in opposite directions.

## Coming Up With The Solution

### Example 1: two beats, four parcels

Take parcels A (beat 2, 50 g), B (beat 1, 30 g), C (beat 2, 90 g) and D (beat 1, 70 g). By beat, B and D come before A and C. Inside beat 1 the heavier D is before B. Inside beat 2 the heavier C is before A. The order is D, B, C, A.

**Why this example?** the heaviest parcel C does not come first, because its beat is larger.

### Brute force

Keep the parcels in a list and, again and again, search for the one that should come next. That is about n times n steps, fine for a few parcels and wasteful for thousands.

### Optimal

The method `sort_values` takes a list of column names. It orders by the first and uses the next one only where the first is equal. Give `ascending` as a list of the same length: `True` for `beat`, `False` for `grams`. The method returns a new table, so return that result.

## Writing The Solution

Read the input, call `loading_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: passing one direction for both columns, or listing the weight before the beat. Another is calling `sort_values` and then returning the old table.

**The order of the column list is the order of importance.**
