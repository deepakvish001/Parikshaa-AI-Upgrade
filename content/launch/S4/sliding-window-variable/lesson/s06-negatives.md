The window never moves `l` back. That is safe only if dropping an item from the left can never help later. With positive numbers it is true: removing an item can only lower the sum.

A negative number breaks this. Removing a loss makes the sum **bigger**. Adding a loss makes it **smaller**. So the shrink can stop too early, or throw away a start that would have been good later.

Harpreet runs a dhaba on a highway. His profit per day, in hundreds of rupees, is `5 -6 4 3 -1 6`. What is the shortest run of days with a total of at least 8?

**Worked example 4** compares the window with a brute force. The window says 6. At day 6 the total is 11. It removes the 5, the sum drops to 6, and it stops. But removing the -6 next would raise the sum again. The real answer is 3 days: `3 -1 6` makes 8.

For the days `-5 10` and S = 10, the window never sees a sum of 10, so it says 0. Yet the single day 10 is enough. With only positive days, `3 7 2 6 4` and S = 12, both agree on 3.

With negatives, use prefix sums instead:

- "Sum exactly S": prefix sums and a hash map, O(n).
- "Longest with sum at most S": prefix sums, a running maximum and binary search, O(n log n).
- "Shortest with sum at least S": prefix sums and a monotonic deque, in stage S5.

> **Note:** Before you write a window, ask: "If a stretch is good, is every stretch inside it good too?" If you cannot say yes, the window can be wrong.
