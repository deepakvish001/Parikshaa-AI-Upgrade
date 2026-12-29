Arrange the numbers `1` to `n` in a circle so that exactly `k` neighbouring pairs have an odd sum.

- The `n` crates stand on a round belt. A scanner looks at every pair of **neighbouring** crates once, including the last and the first of your list.
- It beeps when the **sum of the two numbers is odd**.

**Return an order in which it beeps exactly `k` times**, or say that this cannot be done.

There are several test cases. Write the function `beepRing(n, k)` (in Python and C: `beep_ring`) that returns the order of the crates, or an empty list if there is none.
