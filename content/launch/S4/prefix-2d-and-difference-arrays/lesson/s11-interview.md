In interviews, 2D prefix sums come up as "sum of a submatrix", "count the 1s in a region" or "the largest square with sum at most k". Difference arrays come up as "flight bookings", "car pooling" or "how many meetings overlap at each time". Your first job is to see the rectangle or the interval inside the story.

Say the brute force first: a loop over each rectangle, O(n·m) per query. Then give the plan and its cost. Name your guards: the corner, `d[r+1]` and not `d[r]`, the extra row and column, and 64-bit sums.

In contests (ratings about 1100 to 1500, and ICPC regionals), these tools are often 1 step of a bigger idea. A difference array counts how many intervals cover each point. A 2D prefix tests every `k × k` square in O(1), and a binary search on `k` finds the best size. A grid of up to 2000 × 2000 usually means "a few O(n·m) passes".
