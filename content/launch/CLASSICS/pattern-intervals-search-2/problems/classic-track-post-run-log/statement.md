Write a sorted list of different numbers as a short log of ranges. The list `posts` holds integers in increasing order, with no number twice. Some may be negative.

A **run** is a group of numbers in the list that go up by exactly 1 each time, and it cannot be made longer. A run with two or more numbers is written as `first..last`, for example `4..7`. A number that stands alone is written by itself, for example `9`.

**Return the shortest such log: all the runs, from the smallest numbers to the largest.**

Write the function `shortLog(posts)` (in Python: `short_log`). In C, write the first and last number of every run into two arrays and return how many runs there are.
