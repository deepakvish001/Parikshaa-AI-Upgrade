You get `t` pairs of ticket numbers. The ticket with the **bigger digit sum** wins. **For each pair, print `FIRST` if the first ticket has the bigger digit sum, `SECOND` if the second ticket has the bigger digit sum, and `EQUAL` if the two digit sums are the same.**

For example, ticket 381 has digit sum 3 + 8 + 1 = 12, and ticket 29 has digit sum 2 + 9 = 11, so ticket 381 wins. Ticket 1000 has digit sum 1, so it loses to ticket 9, even though 1000 is the bigger number.

Write a function `digitSum(n)` that returns the sum of the digits of `n`. Call it for both tickets of every pair.

Ticket numbers can be very long: up to 10^18.
