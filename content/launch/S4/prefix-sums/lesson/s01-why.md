Think of a kirana shop that writes its sales in a notebook, 1 line per day. At the end of the month the owner asks: "How much did we sell from the 5th to the 12th?" Then: "And from the 10th to the 25th?" Each question is a **range sum**: the total of a stretch of an array, from index `l` to index `r`, both ends included.

You can answer by adding the days one by one. That works for 1 question. It does not work for 10^5 questions on an array of 10^5 numbers, and contests and interviews ask exactly that.

A **prefix sum** fixes it. You make 1 pass over the array and store the running totals. After that, every range sum is 1 subtraction: O(1) time, however long the range is.

The same idea answers many other questions. How many rainy days were there between 2 dates? Is there a point where the left side weighs the same as the right side? When did a wallet first go below zero? What is the XOR of a stretch of numbers?

This chapter builds the prefix array step by step. Then it gives the range formula and its off-by-one trap, the prefix family (count, XOR, max), balance and equilibrium problems, and the overflow fix with 64-bit numbers. Every program is in C++ and in Java.
