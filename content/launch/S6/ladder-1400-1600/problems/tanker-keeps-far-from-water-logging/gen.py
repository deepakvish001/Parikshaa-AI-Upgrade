import random
import sys

# Args: seed r c percent kind (kind: open, rand, bottom, snake, corner, blocked, doors)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p, kind = A[1], A[2], A[3], A[4]
if kind == "bottom":
    g = [["." for _ in range(c)] for _ in range(r)]
    for i in range(r // 2, r):
        for j in range(c // 2):
            g[i][j] = "W"
elif kind == "snake":
    # walls with a hole at alternate ends, so the only route is very long
    g = [["." for _ in range(c)] for _ in range(r)]
    for i in range(1, r, 2):
        g[i] = ["W"] * c
        g[i][c - 1 if i % 4 == 1 else 0] = "."
elif kind == "corner":
    # one water cell, so the safety is as large as it can be
    g = [["." for _ in range(c)] for _ in range(r)]
    g[0][c - 1] = "W"
elif kind == "blocked":
    g = [["W" if j == c // 2 else "." for j in range(c)] for _ in range(r)]
elif kind == "doors":
    # a wall with a narrow door on the straight way and a wide door far off
    g = [["." for _ in range(c)] for _ in range(r)]
    for i in range(r):
        if not (i < 3 or r - 41 <= i < r - 20):
            g[i][c // 2] = "W"
else:
    g = [["W" if rng.randint(1, 100) <= p else "." for _ in range(c)] for _ in range(r)]
    if kind == "open":
        g[0][0] = g[r - 1][c - 1] = "."
if not any("W" in row for row in g):
    g[rng.randrange(r)][rng.randrange(c)] = "W"
print(r, c)
for row in g:
    print("".join(row))
