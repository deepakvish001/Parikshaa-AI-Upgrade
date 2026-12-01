Many 800 answers are a minimum, a maximum, or a difference. "You may only decrease numbers; make them all equal in the fewest steps": no number can go up, so every number comes down to the minimum, and the answer is the sum of (a[i] − min).

When the order of the input does not matter, **sort**. After sorting, the best choices often sit next to each other. To choose k numbers with the smallest gap between the largest and the smallest, take k neighbours in sorted order (worked example 2 proves it).

**Simple greedy** belongs here: "take the biggest coin that fits", "serve the shortest job first". A greedy is a guess until you give a reason. The usual reason is an exchange: take any best answer, swap 1 of its choices for the greedy choice, and show it does not get worse.

1 pass for the minimum is O(n); a sort is O(n log n), fine for n up to 2·10^5.

**The first question to ask yourself:** "Does the order of the input matter? If not, what does the answer look like after sorting?"
