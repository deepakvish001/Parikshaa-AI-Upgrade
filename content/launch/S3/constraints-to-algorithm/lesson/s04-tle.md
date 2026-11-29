You submitted and got TLE. Do not start by changing things at random. Work in this order.

1. **Find the hot loop.** Look for the code that runs the most times: usually the deepest loop, or a loop inside a function that is called from another loop. That is where the time goes. Count how many times it runs at the largest n.
2. **Reduce the complexity class first.** If that count is 10^10, no small fix will help. You need a better algorithm. Common moves: a prefix-sum array instead of adding up a range again and again, sorting plus binary search instead of checking every pair, a hash set instead of searching a list. Going from O(n²) to O(n log n) at n = 10^5 cuts the work by a factor of several thousand.
3. **Then cut the constants.** When the count is already near 10^8, these help:
   - **Fast I/O.** In C++, `ios::sync_with_stdio(false); cin.tie(nullptr);` and `'\n'` instead of `endl`, which flushes the output every time. In Java, `BufferedReader` instead of `Scanner`, and 1 `StringBuilder` or `PrintWriter` for all output.
   - **Avoid recomputation.** Do not call a sort, a power function or `strlen` inside a loop when the value does not change. Compute it once, before the loop.
   - **Avoid heavy containers in the hot loop.** A `map` costs O(log n) and jumps around in memory. An array indexed by the value is much faster when the values are small. In Java, `ArrayList<Integer>` and `HashMap<Integer, Integer>` box every number; use `int[]` when you can.
4. **Test the worst case, not the sample.** Make the largest input, for example 2 · 10^5 numbers, and run it on your machine.

> **Note:** Step 2 is almost always the real fix. Fast I/O can turn 1.5 seconds into 0.8 seconds. It cannot turn 100 seconds into 1.

Worked example 3 shows step 2 on a real case: range sums, first by walking each range, then with prefix sums.
