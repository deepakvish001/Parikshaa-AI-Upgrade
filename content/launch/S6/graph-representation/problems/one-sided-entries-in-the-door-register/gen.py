import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, fill, flips = A[1], A[2], A[3]
g = [["0"] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        g[i][j] = g[j][i] = "1" if rng.randint(1, 100) <= fill else "0"
for _ in range(flips if n > 1 else 0):
    i, j = rng.sample(range(n), 2)
    g[i][j] = "1" if g[i][j] == "0" else "0"
print(n)
for row in g:
    print("".join(row))
