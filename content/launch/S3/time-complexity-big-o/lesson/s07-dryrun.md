Let's watch the triangle loop of worked example 2, small enough to follow by hand: n = 5, the outer `i` goes from 0 to 4 and the inner `j` goes from `i` to 4. Each frame shows the state after one full turn of the outer loop, with the lines printed so far.

For i = 0 the inner loop runs 5 times, for i = 1 it runs 4 times, and so on down to 1. So `count` goes 5, 9, 12, 14, 15. The total is 5 + 4 + 3 + 2 + 1 = 15, which is n(n + 1)/2 = 5 · 6 / 2.

Notice that the inner loop gets shorter each time, but the total is still about half of n². Half of n² is still O(n²): rule 1 drops the half.
