## Problem

**Find the seat that holds the parcel after k passes around a circle.**

```text
Input    Output
6 4 13   5
```

There are 6 seats and the parcel starts at seat 4. After 13 passes, two full rounds are gone and one pass remains, so the seat is 5.

## Understand The Problem

- `n` is the number of children.
- `s` is where the parcel starts.
- `k` is the number of passes and can be very large.

> **Note:** Seat numbers start from 1, so a plain remainder can give 0, which is not a seat.

## Coming Up With The Solution

### Example 1: a ring of five

Take 5 seats, start at seat 4 and pass 8 times. Counting from 0, the start is position 3. Adding 8 gives 11. The remainder of 11 by 5 is 1. Counting from 1 again gives seat 2. By hand: 5, 1, 2, 3, 4, 5, 1, 2. It agrees.

**Why this example?** The parcel goes past the last seat twice, so the wrap is really used.

### Brute force

Pass the parcel one seat at a time and go back to 1 after `n`. It is correct, but `k` can be a thousand million, so the full rounds should be skipped first.

### Optimal

A full round of `n` passes brings the parcel home, so only `k % n` matters. To use the remainder safely, shift the seats to start at 0: the start is `s - 1`. Add `k`, take the remainder by `n`, and add 1 to return to seat numbers.

## Writing The Solution

Read the input, call `holder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:passing-the-parcel-circle-hold-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: writing `(s + k) % n`. When the answer is the last seat this prints 0.

**Shift to zero, take the remainder, and shift back.**
