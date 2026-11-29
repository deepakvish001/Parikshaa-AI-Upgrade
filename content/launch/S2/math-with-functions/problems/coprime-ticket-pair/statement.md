At the Diwali fair of Saraswati Vidyalaya, every visitor gets a ticket with a number on it. At the lucky-draw stall, two friends put their tickets together. The pair wins a small prize if it is a **friendly pair**: no number bigger than 1 divides **both** ticket numbers.

In other words, `a` and `b` are a friendly pair when their greatest common divisor is 1. Such numbers are called **coprime**.

You get `t` pairs of ticket numbers. **For each pair, print `YES` if it is a friendly pair and `NO` if it is not.**

Write a function `gcdOf(a, b)` with Euclid's rule and print `YES` when `gcdOf(a, b) == 1`. Ticket numbers go up to 10^12, so trying every common divisor is too slow.

The number 1 is friendly with every number, even with 1. Two equal numbers bigger than 1 are never friendly.
