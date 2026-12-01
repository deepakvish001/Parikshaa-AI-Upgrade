A city in Kerala has put up n lamp posts at integer points (x, y) on its map. The list has some posts 2 times, because 2 teams counted the same post. Then a survey team checks q points. **Print the number of different lamp posts, and the number of checked points that have a lamp post.**

The first line has `n` (1 ≤ n ≤ 10^5), and the next n lines have `x y` of a post. Then a line has `q` (1 ≤ q ≤ 10^5), and the next q lines have `x y` of a checked point. Every coordinate is from -10^9 to 10^9. Print 2 lines: the number of different posts, then the number of checked points that are posts. A checked point that appears 2 times counts 2 times.

For the posts (2, 3), (-1, 4), (2, 3), (0, 0), (5, -2) and the checks (2, 3), (3, 2), (0, 0), (5, 2), print 4 and 2: (3, 2) and (5, 2) are not posts. For the posts (1, 0) and (0, 1000000000) and the checks (1, 0), (0, 1), (1000000000, 0), print 2 and 1. The key `x * 1000000000 + y` would give both posts the same number.

Turn each point into 1 `long` key that never collides: shift x and y by 10^9 so they are at least 0, then use `(x + OFF) * M + (y + OFF)` with `M = 2000000001`. Use a `HashSet<Long>`, and make sure every key is a `long`. The starter reads the input and prints 2 numbers; fill in the middle.
