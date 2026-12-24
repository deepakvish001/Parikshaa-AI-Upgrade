import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p, kind = A[1], A[2], A[3], A[4]
if kind == "bottom":
    g = [["." for _ in range(c)] for _ in range(r)]
    for i in range(r // 2, r):
        for j in range(c // 2):
            g[i][j] = "W"
else:
    g = [["W" if rng.randint(1, 100) <= p else "." for _ in range(c)] for _ in range(r)]
    if kind == "open":
        g[0][0] = g[r - 1][c - 1] = "."
if not any("W" in row for row in g):
    g[rng.randrange(r)][rng.randrange(c)] = "W"
print(r, c)
for row in g:
    print("".join(row))
