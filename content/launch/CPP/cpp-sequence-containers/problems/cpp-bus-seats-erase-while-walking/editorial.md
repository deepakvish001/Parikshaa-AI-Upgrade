## Problem

**How do you take every matching rider out of a vector without skipping anyone?**

```text
Input    Output
6        2 11 12 1
1 11 3   0 1
1 12 3   1 13 0
1 13 5   inside
2 3
2 4
2 5
```

At stop 3 the riders 11 and 12, side by side, both leave and one rider remains. At stop 4 nobody leaves. At stop 5 rider 13 leaves and the bus is empty.

## Understand The Problem

- All riders with that stop leave at one halt.
- The riders who stay keep their order.
- The returned tickets are in list order.

> **Note:** two matching riders next to each other are the case that breaks a careless loop.

## Coming Up With The Solution

### Example 1: two neighbours leave

Take riders A(2), B(2), C(7) and halt at 2. `it` is on A, which matches, so A is saved and erased. The returned iterator is on B, which moved into the first place. B matches too, and is erased. Now `it` is on C, which stays, so `++it` reaches `end()`.

**Why this example?** a loop that always steps forward would jump over B.

### Brute force

Copy the riders who stay into a new vector, collect the others, then assign the new vector back. It is simple and right, but it uses a second list.

### Optimal

`erase` shifts everything behind the removed element one place to the left, and every iterator from that point on becomes invalid. It returns a fresh iterator to the element now standing there. So take that value after erasing, and increase the iterator only when nothing was removed. This is why the `for` loop has an empty third part.

## Writing The Solution

Read the input, call `getDown`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: writing `++it` or `i++` after every round, which skips the rider that slid into the empty place.

**Erase gives you the next iterator, so use it.**
