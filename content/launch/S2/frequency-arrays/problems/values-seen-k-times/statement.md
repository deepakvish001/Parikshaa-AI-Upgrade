Every year the Diwali mela in Indore has many rides, and each ride has a number from `0` to `100000`. When a child buys a ticket, the counter stamps the ride's number on it. At night, Mr. Bansal collects all the tickets of the day.

The mela pays a small bonus to every ride that sold an exact target of `k` tickets. A ride that sold more, or fewer, gets no bonus. So Mr. Bansal asks: **which ride numbers appear exactly `k` times?**

Write the function `valuesSeenK(a, k)`. It gets the array `a` of ride numbers and the number `k`, and returns every value that appears in `a` exactly `k` times, from smallest to largest. The code that reads the input and prints the answer is already written.

A ride that sold `k + 1` tickets does not count. If no ride sold exactly `k` tickets, the answer is `NONE`.
