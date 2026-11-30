In interviews, prefix sums are a tool for the first 10 minutes. The question rarely says "prefix". It says: answer many range queries; find the point where both sides are equal; count the subarrays with sum `k`; find the longest stretch with as many 0s as 1s. Your first job is to see the range total hiding inside.

Say the brute force first: "a loop per query is O(n·q)". Then give the prefix plan and its O(n + q) time. Name the 2 traps you guard against: the off-by-one and the overflow. Interviewers listen for both.

In contests (problems rated about 1000 to 1300, and ICPC regionals), prefix sums are rarely the whole problem. They are 1 step inside a bigger idea: binary search on the answer, two pointers, counting with a hash map, or a 2D grid of prefix sums. A problem with `n, q ≤ 2 · 10^5` and values up to 10^9 almost always wants a 64-bit prefix.
