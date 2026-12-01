Ravi drives an auto-rickshaw in Nagpur. He writes down what he earns each day. His brother asks: "Which 4 days in a row earned the most?" Each run of 4 days next to each other is a **window**. The window has a fixed size, k = 4, and it moves 1 day at a time.

This question comes up all the time:

- The best (or worst) total over k days in a row: sales, rainfall, runs, marks.
- The average of every k readings, like a 7-day average.
- How many **different** items sit in each block of k: kinds of flowers, kinds of sweets.
- Does some block of k letters use the same letters as a word? That is an **anagram window**.

All of these have the same shape. There is an array of n values, and we look at every block of k values side by side. There are exactly **n - k + 1** such blocks.

The slow way adds up each block from scratch. The **sliding window** keeps the answer for one block and fixes it as the window moves: 1 value comes in on the right, 1 value goes out on the left. So each step costs O(1), and the whole job is O(n).

> **Note:** This is the two-pointer idea from the last chapter with a rule: the gap between the 2 pointers never changes. The left end is always k places behind the right end.
