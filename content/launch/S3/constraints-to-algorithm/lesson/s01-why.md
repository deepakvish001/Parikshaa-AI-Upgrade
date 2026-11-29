You read a problem, find a correct idea and code it. Then the judge says **Time Limit Exceeded** on test 14. The idea was right, but it was too slow from the start.

Most of the time you could have known that before writing a line. Every problem gives you its **constraints**: how big n can be, the **time limit** and the **memory limit**. Together with 1 number, about 10^8 simple operations per second, they tell you how fast your algorithm must be.

In the last chapter you learned to count the work of code as a Big-O. Now turn it around. Put the largest n into the Big-O and you get a number of operations. Divide by 10^8 and you get seconds. If n is 10^5 and your idea is O(n²), that is 10^10 operations, about 100 seconds. The limit is 1 or 2 seconds. So you need a better idea, probably O(n log n), and you know it before you start.

This chapter gives you the table that maps n to a complexity, shows what to do when a TLE comes anyway, and explains why the same idea can pass in C++ and fail in Java.
