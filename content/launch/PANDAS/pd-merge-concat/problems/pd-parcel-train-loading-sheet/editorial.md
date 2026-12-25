## Problem

**For every city with parcels and trains, how many parcel-train lines are there, and what do the parcels really weigh?**

```text
Input       Output
1           1
3 4         kota 2 2 4 12
11 kota 5
12 kota 7
13 puri 4
901 kota
902 kota
901 kota
903 agra
```

Kota has two parcels and, after removing the repeated row, two trains, so the sheet has four lines there. The parcels weigh 12 together, although the sheet shows each of them twice.

## Understand The Problem

- The key `city` repeats in both tables, so the join is many to many.
- A repeated train row is one stop.
- `weight` belongs to the parcel, not to a line of the sheet.

> **Note:** the sum of `weight` over the joined table is too big by a factor of the number of trains.

## Coming Up With The Solution

### Example 1: two parcels, three trains

Take parcels of weight 2 and 6 for Agra and three trains there. The join gives 2 x 3 = 6 lines. Adding the weight column of those lines gives 24, but only 8 kilos are waiting. So we keep weight 8 from the parcel table and 6 lines from the product.

**Why this example?** the same join that is right for counting lines is wrong for adding weights.

### Brute force

For every city, scan all parcels and all trains and put the train numbers in a set. It is correct, but it reads both full tables once per city, which is slow with many cities.

### Optimal

Remove repeated train rows. Group parcels by city to get the count and the weight, and group trains by city to get the number of trains. Now each table has one row per city, so an inner join is one to one and drops cities missing on either side. Multiply the counts to get `lines`, then sort by `lines` descending and `city` ascending.

## Writing The Solution

Read the input, call `loading_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((p + r) log(p + r)) and the extra space is O(p + r).

Common mistake: merging first and summing afterwards; `validate="many_to_one"` in `merge` is a cheap way to be told when rows are about to multiply.

**Before you sum after a merge, ask how many times each value now appears.**
