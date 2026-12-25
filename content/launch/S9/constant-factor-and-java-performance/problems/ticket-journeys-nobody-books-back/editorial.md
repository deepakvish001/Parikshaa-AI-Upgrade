## Problem

**Count the bookings that nobody books back, and the station pairs booked in both directions.**

```text
Input   Output
5       2 1
10 20
20 10
10 30
40 20
10 20
```

The bookings 10 to 20 and 20 to 10 answer each other, so 10 and 20 form one two-way pair. The third booking of this pair changes nothing. The bookings 10 to 30 and 40 to 20 have no reverse.

## Understand The Problem

- A booking is a direction: 10 to 20 is not the same as 20 to 10.
- Lonely counts bookings, so repeats count again.
- Two-way counts station pairs, so repeats count once.

> **Note:** The codes go up to 10^9, so they cannot be array positions.

## Coming Up With The Solution

### Example 1: repeats on both sides

Take the bookings 3 to 4, 3 to 4, 5 to 6, 6 to 5 and 6 to 5. Nobody books 4 to 3, so both copies of 3 to 4 are lonely. The bookings between 5 and 6 go both ways and give one pair. The answer is 2 and 1.

**Why this example?** The two numbers treat repeats in different ways, and this example shows both.

### Brute force

For each booking, scan all bookings for the opposite one. With 40000 bookings that is about 1.6 billion comparisons.

### Optimal

Write a journey as one number, `src · 2^30 + dst`. Since `dst` is below `2^30`, different journeys get different numbers. Put all of them in a set or a sorted array. For each booking look up `dst · 2^30 + src`. If it is missing, add 1 to lonely. If it is there, store the pair with the smaller code first, and count the different stored numbers at the end. One long value is much cheaper than a pair object or a text key.

## Writing The Solution

Read the input, call `oneWayBookings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-journeys-nobody-books-b-run]]

The time complexity is O(n log n) or O(n) on average and the extra space is O(n).

Common mistake: a shift that is too small. Then two different journeys share one number.

**Two small integers make one long, and one long is cheap to hash and to sort.**
