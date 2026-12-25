Devika organises the Baisakhi mela. `n` vendors want a place along a road that is `W` metres long. The stall of vendor `i` needs `width[i]` metres and pays her `fee[i]` rupees. She accepts any set of vendors whose stalls fit on the road together.

One vendor may cancel at the last minute, but she does not know which one. **For every vendor `i`, find the largest total fee she can collect if vendor `i` does not come.** Each of these `n` questions is separate: only that one vendor is missing.

Write the function `bestWithout(n, W, width, fee)` (in Python and C: `best_without`) that returns the `n` answers.
