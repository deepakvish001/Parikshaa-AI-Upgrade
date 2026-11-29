Ramesh ji is a conductor on a city bus in Jaipur. Every ticket he gives out has a long number printed on it. To make the ride fun, he plays a small game with the school children on his bus.

He adds up the **digits** of a ticket number. If that digit sum is a **prime number**, the ticket is **lucky** and its owner gets a toffee. For example, ticket 2003 has digit sum 2 + 0 + 0 + 3 = 5, and 5 is prime, so it is lucky. Ticket 121 has digit sum 1 + 2 + 1 = 4, and 4 = 2 × 2 is not prime.

Remember: **1 is not a prime number**. So ticket 10 (digit sum 1) is not lucky.

You get `t` ticket numbers. **For each ticket, print `LUCKY` if its digit sum is prime, and `PLAIN` if it is not.**

Write it with two small functions:

- `digitSum(n)` returns the sum of the digits of `n`;
- `isPrime(x)` returns true if `x` is prime.

Then a ticket is lucky when `isPrime(digitSum(n))` is true.

Ticket numbers can be very long: up to 10^18. They do not fit in a 32-bit `int`.
