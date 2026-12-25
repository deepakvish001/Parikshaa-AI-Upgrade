In a dark store, `n` crates numbered `1` to `n` stand on a round belt. A scanner looks at every pair of **neighbouring** crates once, including the last and the first of your list. It beeps for a pair when the **sum of the two numbers is odd**.

The manager wants to test the scanner's counter. **Arrange the `n` crates around the belt so that it beeps exactly `k` times**, or say that this cannot be done.

There are several test cases. Write the function `beepRing(n, k)` (in Python and C: `beep_ring`) that returns the order of the crates, or an empty list if there is none.
