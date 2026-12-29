Among all the longest common subsequences of two lists, return the `k`-th in alphabetical order.

Two lists of cities are given, one letter for each city, in the order they are visited. A **shared tour** is made of cities that appear in both lists in the same order. Other cities may come in between. You want tours with **as many cities as possible**.

Write all **different** longest tours (different strings) in alphabetical order. **Return the `k`-th of them.** If there are fewer than `k`, or the two lists share no city, return `-1`.

Write the function `kthTour(a, b, k)` (in Python and C: `kth_tour`) that returns the tour or the text `-1`.
