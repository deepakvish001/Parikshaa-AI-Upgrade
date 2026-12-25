A track inspector walks along a railway line and checks posts. Every post has an integer number. Posts before the main junction have negative numbers. At night he has the list `posts` of all posts he checked, in increasing order, with no number twice.

He wants a short log. A **run** is a group of numbers in the list that go up by exactly 1 each time, and it cannot be made longer. A run with two or more numbers is written as `first..last`, for example `4..7`. A number that stands alone is written by itself, for example `9`.

**Return the shortest such log: all the runs, from the smallest numbers to the largest.**

Write the function `shortLog(posts)` (in Python: `short_log`). In C, write the first and last number of every run into two arrays and return how many runs there are.
