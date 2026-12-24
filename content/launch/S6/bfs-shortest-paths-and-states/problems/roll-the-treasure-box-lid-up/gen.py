import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
if kind == "snake":
    g = [["."] * c for _ in range(r)]
    for k, i in enumerate(range(3, r - 3, 4)):
        g[i] = ["#"] * c
        for j in range(3):
            g[i][c - 1 - j if k % 2 == 0 else j] = "."
    g[0][0] = "S"
    g[r - 1][c - 1] = "T"
else:
    wall = 0.15 if kind == "random" else 0.0
    g = [["#" if rng.random() < wall else "." for _ in range(c)] for _ in range(r)]
    a, b = rng.sample(range(r * c), 2)
    g[a // c][a % c] = "S"
    g[b // c][b % c] = "T"
print(r, c)
for row in g:
    print("".join(row))
