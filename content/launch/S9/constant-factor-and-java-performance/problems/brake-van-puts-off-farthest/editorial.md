## Problem

**Follow the parcels in the van and count the ones that are never put off.**

```text
Input   Output
5 10    4 14
4 5
3 3
6 6
5 5
2 7
```

The van takes parcels 1 and 2. At station 3 parcel 2 is unloaded and parcel 3 boards, giving 10 kg. Parcel 4 makes it 15 kg, so parcel 3, which goes farthest, is put off.

## Understand The Problem

- `dest[i]` says where the parcel leaves by itself.
- A put off parcel is gone for good.
- On a tie of destinations the later parcel leaves.

> **Note:** Arrived parcels need no search: they only lower the load.

## Coming Up With The Solution

### Example 1: a tie on the destination

Take a limit of 5 kg and parcels of 2 kg to 9, 3 kg to 9 and 2 kg to 8. The third makes 7 kg. Two parcels go to 9, and the later one, of 3 kg, is put off. Two parcels with 4 kg arrive.

**Why this example?** The two tied parcels have different weights, so a wrong tie rule changes the weight in the answer.

### Brute force

Keep a list and search all of it for each parcel that is put off. With 30000 parcels aboard and 30000 removals that is near a billion steps.

### Optimal

Pack each parcel as `dest · 2^17 + i`. The larger number goes farther, or boarded later on a tie, so a max-heap gives the right parcel. Keep the load, and for every destination the weight aboard that goes there. At station `i` subtract the bucket of `i`. An arrived parcel stays in the heap, but its key is smaller than the key of every parcel still aboard, so it never comes to the top while the van is too heavy. When you put a parcel off, take its weight out of the load and out of its bucket.

## Writing The Solution

Read the input, call `brakeVanLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brake-van-puts-off-farthest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: packing the key into 32 bits, which overflows for large destinations.

**Removal by time can often be only a subtraction, with no heap work at all.**
