import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, drawish = A[1], A[2]
g = [["."] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        r = "D" if rng.randrange(100) < drawish else rng.choice("WL")
        g[i][j] = r
        g[j][i] = {"W": "L", "L": "W", "D": "D"}[r]
print(n)
for row in g:
    print("".join(row))
