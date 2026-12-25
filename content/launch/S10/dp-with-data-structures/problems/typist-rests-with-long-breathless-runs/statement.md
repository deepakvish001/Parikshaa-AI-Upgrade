Farida types at a printing press. Today she has `n` lines to type, in order. Line `i` has `len[i]` characters.

After any line except the last, she may take a break. A break after line `i` costs `cost[i]` minutes. Between two breaks (also from the start to the first break, and from the last break to the end) she types one **run** of lines. A run may have at most `K` characters in total.

**Find the smallest total cost of the breaks.** A line cannot be split. If some line cannot fit in any run, the answer is `-1`.

Write the function `minTiredness(n, K, len, cost)` (in Python and C: `min_tiredness`) that returns this number.
