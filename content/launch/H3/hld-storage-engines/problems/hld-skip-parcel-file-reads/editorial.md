## Problem

**Say surely not or maybe for a parcel, from a few marks and without its number.**

```text
Input     Output
14        found
10 2      no read
1 0       wasted read
3 1       4
add 12    wasted read
add 25    no read
find 12   2
find 36
find 62
marked
gone 25
find 25
clean
find 25
marked
```

`36` shares place 6 with parcel `25`, but its other place, 9, is off, so nobody has to open the file. `62` has both places on because of `12`: a wasted read, which is allowed.

## Understand The Problem

- Off is proof, on is only a hint.
- A wasted read costs a little time. A hidden parcel would be a wrong answer to a customer, so it must never happen.
- When a parcel leaves, its marks stay, because another parcel may need them.

> **Note:** The size stays `places` marks, whether the file has 10 parcels or 10 lakh. With more parcels only the wasted reads grow.

## Coming Up With The Solution

### Example 1: why a mark is not switched off

Take 8 places and the functions `n mod 8` and `(2n + 1) mod 8`. Parcel 3 switches on 3 and 7, parcel 11 also 3 and 7. If parcel 3 leaves and we switch its marks off, the filter says surely not for 11, which lies in the file.

**Why this example?** Two parcels with the same marks look the same to the filter. It cannot know who else needs a mark.

### Brute force

Keep the numbers of all parcels and compute their places again for each question. It gives the same answers, but memory grows with the file, and that is what we wanted to save.

### Optimal

Keep one array of marks. `add` sets the places of all functions to on; setting it twice changes nothing. `maybe` stops at the first mark that is off. `rebuild` starts with a new array, and only so do the marks of old parcels go away.

## Writing The Solution

Make one `ParcelFilter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per add and per question and the extra space is O(places).

Common mistake: To say maybe when any one mark is on. In a filled filter nearly every stranger has one mark on, so the file is opened almost every time and the filter saves nothing.

**A filter in front of a slow file may send you there for nothing, but may never keep you away from what is there.**
