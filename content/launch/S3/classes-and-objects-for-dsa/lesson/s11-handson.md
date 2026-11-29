**Task: points by distance from the origin.** Read n (1 ≤ n ≤ 2 · 10^5), then n points, 1 per line, as 2 integers x and y with |x|, |y| ≤ 10^9. Print the points, 1 per line as `x y`, sorted by their squared distance x² + y² from (0, 0). On a tie, the smaller x comes first; on a tie in x too, the smaller y. Repeated points are all printed.

For the points (3, 4), (−1, 0), (0, −5) and (2, 2), the squared distances are 25, 1, 25 and 8. So the order is (−1, 0), (2, 2), (0, −5), (3, 4): the 2 points at 25 tie, and x = 0 comes before x = 3.

Build it with your own `Point` type: a `dist2()` method, and `operator<` in C++ or `Comparable<Point>` in Java. The starter reads and prints the points but does not sort them.

2 traps wait here. x² + y² can reach 2 · 10^18, far past `int`, so the coordinates and the distance must be 64-bit (`long long` or `long`). And compare with `Long.compare`, not by subtracting 2 distances.
