Meena runs a tiffin service in Indore. Every evening she writes down the profit of the day, in rupees. On a good day it is positive. On a rainy day, when few people order, it can be **zero or negative**.

She keeps the numbers for `n` days in a notebook, day 1 first. Now she wants a second row under them: after each day, how much has she made **in total so far**?

**For each day, print the running total: the sum of the profits from day 1 up to and including that day.**

Store the profits in an array and write one function:

- `runningTotals(a)` returns a new array `r` of size `n`, where `r[i] = a[0] + a[1] + ... + a[i]`.

Day `d` of the story is stored at index `d - 1`. A running total can be much bigger than any one day: with many days of 10^9 rupees it passes 2^31 - 1, so use 64-bit numbers (`long long` in C++, `long` in Java). The program must stay fast for 10^5 days.
