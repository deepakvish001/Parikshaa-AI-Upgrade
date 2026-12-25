A cinema wants to know how many customers it really has. It has `n` bookings. Each booking was made with a phone number `p` and a payment card `c`. Phones and cards are numbered separately, so phone `5` and card `5` have nothing to do with each other.

Two bookings belong to the same customer if they use the same phone **or** the same card. This carries on in a chain: if booking A matches B, and B matches C, then A and C are the same customer too.

**Find the number of customers, and the largest number of bookings made by one customer.**

Write the function `countCustomers(n, bookings)` (in Python and C: `count_customers`).
