## Problem

**Count the parcels that fall into each bin.**

```text
Input    Output
2 3      0 4 1
0 5 0
D LR D
R D LD
```

The 5 parcels reach the box `LR`: 3 go left and 2 go right. The left 3 then take `R` to column 2. The right 2 use `LD`, one to column 2 and one to column 3.

## Understand The Problem

- `flap[i * c + j]` is the list of one box.
- A parcel moves exactly one row down at every box.
- The counts can pass 32 bits.

> **Note:** The order of arrival does not matter, because all parcels look the same. Only the number that reaches a box matters.

## Coming Up With The Solution

### Example 1: one box with a longer list

A box with the list `LDD` gets 8 parcels, in a middle column. `8 // 3` is 2 and `8 % 3` is 2. The places get 3, 3 and 2 parcels. So 3 go left and 5 go down.

**Why this example?** The leftover parcels go to the first places of the list, and two places share the same direction.

### Brute force

Drop every parcel and turn the flaps. With up to 10^10 parcels in one column this can never finish.

### Optimal

A box that receives `x` parcels uses its list of length `k` exactly `x // k` times in full, and then `x % k` more places. So work row by row with an array of counts. All parcels of row `i` are known before row `i + 1` is touched. A move outside the wall becomes a move straight down.

## Writing The Solution

Read the input, call `parcelsAtBottom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-wall-turning-flaps-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: giving all the leftover parcels to the first direction, or keeping counts in 32-bit integers.

**When identical items pass through a rotating switch, divide the count instead of moving the items.**
