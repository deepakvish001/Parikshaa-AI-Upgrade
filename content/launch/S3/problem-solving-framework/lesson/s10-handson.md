**Task: pairs with a sum divisible by 3.** You get n integers, which can be negative. Count the pairs i < j where a_i + a_j is divisible by 3.

Use the 4 steps. The limits rule out O(n²), and the answer can pass 2^31. Write `countBrute` first and check it by hand on the 2 samples. Then find the observation, as with even-sum pairs: what does the remainder of a sum by 3 depend on? Write `countFast`, and compare it with your brute on small random arrays with negatives and 0 before you submit. The starter's `countFast` returns 0 for now. C++ and Java share the same tests.
