Before a ground run, `n` fuel tanks in the hangar hold `a[1], a[2], …, a[n]` litres. The test engine takes fuel **one litre at a time**, always from the tank that holds the **most** fuel at that moment. If several tanks hold the most, it takes from the one with the smallest number.

**Which tank gives the `k`-th litre, and how many litres does that tank hold right after giving it?**

Write the function `kthLitre(a, k)` (in Python and C: `kth_litre`) that returns the tank number (from `1`) and the litres left in it.
