Meena runs a pani-puri stall near a college in Pune. Every night she writes the day's profit or loss in a notebook. On rainy days she loses money. On match days she earns well. One evening her brother asks, "Which run of days in a row was your best?"

That is the **maximum subarray sum** problem. You get an array of numbers, and some of them are negative. You must pick a block of **consecutive** elements with the biggest total.

The same question comes up in many places. A share price goes up and down: which stretch of days gained the most? A cricket team's run rate swings over by over: which spell was the strongest? Each time, the answer is one unbroken piece of an array.

The simple way checks every block, and it is slow. This chapter goes from O(n^3) to O(n^2) and then to O(n) with **Kadane's algorithm**. Kadane makes 1 pass and 1 small choice at every step: start fresh or extend.

You will also find where the best block starts and ends, handle an all-negative array, and meet 3 common variants. Every program is in C++ and in Java.
