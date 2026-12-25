## Problem

**How many parcels go into each bag after old codes are renamed?**

```text
Input            Output
1                2 2 1
1
RL RG
2
RG city
SP air
2
city air
5
RL SP RG ZZ SP
```

In sample 1 the code RL is renamed to RG. The two RG parcels go to city, the two SP parcels to air, and ZZ is not listed, so it is held.

## Understand The Problem

- A rename happens once and needs the whole code to match.
- A code missing from the sorting list means a held parcel.
- Every bag is printed, also an empty one, in the given order.

> **Note:** Two lookups look alike but treat unknown values differently.

## Coming Up With The Solution

### Example 1: renamed codes and an empty bag

Rename AX to BY. Bags are red then blue, and only BY is listed, for blue. The parcels AX, BY, CZ give red 0, blue 2, held 1.

**Why this example?** It has an empty bag, a renamed code and an unknown code in three parcels.

### Brute force

For every parcel, scan the renames and then the sorting list. It works, but it repeats the scan for each parcel.

### Optimal

Use replace with the rename dict: unknown codes stay as they are, and all pairs act at the same time. Use map with the sorting dict: an unknown code becomes a missing value, which is exactly a held parcel. Count with value_counts, then reindex by the bag list with fill_value 0.

## Writing The Solution

Read the input, call `bag_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + r + m + b) per case and the extra space is O(n).

Common mistake: Using map to rename wipes out every code that was not renamed.

**replace keeps strangers, map drops them.**
