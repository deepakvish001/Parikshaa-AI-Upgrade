Every winter a big mela comes to the ground near Ravi's house in Indore. One stall runs a small raffle. Each ticket has a number printed on it. Pappu bhaiya, who runs the stall, does not compare the numbers themselves. He adds up the **digits** of each ticket, and the ticket with the **bigger digit sum** wins.

For example, ticket 381 has digit sum 3 + 8 + 1 = 12, and ticket 29 has digit sum 2 + 9 = 11, so ticket 381 wins. Ticket 1000 has digit sum 1, so it loses to ticket 9, even though 1000 is the bigger number.

You get `t` pairs of tickets. **For each pair, print `FIRST` if the first ticket has the bigger digit sum, `SECOND` if the second ticket has the bigger digit sum, and `EQUAL` if the two digit sums are the same.**

Write a function `digitSum(n)` that returns the sum of the digits of `n`. Call it for both tickets of every pair.

Ticket numbers can be very long: up to 10^18.
