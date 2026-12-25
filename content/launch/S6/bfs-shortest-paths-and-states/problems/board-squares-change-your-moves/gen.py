import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
if kind == "snake":
    g = [["."] * c for _ in range(r)]
    for i in range(1, r, 2):
        g[i] = ["#"] * c
        g[i][c - 1 if i % 4 == 1 else 0] = "."
    g[0][0] = "S"
    last = r - 1 if r % 2 == 1 else r - 2
    g[last][c - 1 if last % 4 == 0 else 0] = "T"
else:
    wall, mark = (0.2, 0.15) if kind == "random" else (0.35, 0.3)
    g = []
    for i in range(r):
        row = []
        for j in range(c):
            x = rng.random()
            row.append("#" if x < wall else rng.choice("WDH") if x < wall + mark else ".")
        g.append(row)
    a, b = rng.sample(range(r * c), 2)
    g[a // c][a % c] = "S"
    g[b // c][b % c] = "T"
print(r, c)
for row in g:
    print("".join(row))
