Bitmask questions in interviews are usually short. The interviewer wants to see 3 things: that you know why masks and subsets are the same thing, that you can count the cost (2^n, n · 2^n, 3^n), and that you can turn an "all pairs" sum into a count per bit. In contests these ideas are everywhere from rating 1200 to 1700, often hidden. A constraint like n ≤ 20 says "try all subsets". A question about all pairs or all stretches with n = 2 · 10^5 says "1 bit at a time". "Make the AND as large as possible" says "greedy from the top bit".

A good habit when you explain a bit solution: say the cost of each loop out loud, give a small example with the bits written out, and say what type every count needs. For n = 10^5 pairs, that is 64-bit.

The 4 questions below are common. Read the question, answer it yourself, then compare.
