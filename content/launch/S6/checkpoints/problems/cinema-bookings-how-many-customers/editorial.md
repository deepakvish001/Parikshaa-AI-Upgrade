## Problem

**Count the customers behind the bookings and find the largest number of bookings of one customer.**

```text
Input   Output
4       2 3
1 1
2 2
1 2
3 3
```

Booking 3 uses phone 1 and card 2, so it links bookings 1 and 2. Booking 4 shares nothing, giving 2 customers, the larger with 3 bookings.

## Understand The Problem

- Phone and card numbers are separate worlds.
- Matching carries on in chains.
- We count bookings, not phones.

> **Note:** A late booking can join two groups that looked like two different customers.

## Coming Up With The Solution

### Example 1: a chain of three bookings

Bookings (1, 1), (2, 2) and then (1, 2). The first two share nothing. The third uses phone 1 and card 2, so all three are one customer with 3 bookings.

**Why this example?** It shows that labels given at arrival time are not final.

### Brute force

Compare every pair of bookings and copy labels until nothing changes. With 50000 bookings that is billions of comparisons.

### Optimal

Make one node for every phone and one for every card, with cards shifted by 200000 so that they never clash. Each booking joins its phone to its card. After all joins, two bookings belong to one customer exactly when their phones have the same root. Count bookings by that root. The number of different roots is the number of customers, and the largest count is the second answer.

## Writing The Solution

Read the input, call `countCustomers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-bookings-how-many-custo-run]]

The time complexity is O(n α(n)) and the extra space is O(phones + cards).

Common mistake: giving phones and cards the same numbering, so that phone 5 is taken for card 5.

**When records share keys, unite the keys and count records by root.**
