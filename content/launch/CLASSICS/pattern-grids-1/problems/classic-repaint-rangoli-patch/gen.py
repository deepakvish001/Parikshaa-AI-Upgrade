import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind = A[1], A[2], A[3]
r, c = rng.randrange(R), rng.randrange(C)
if kind == "one":
    g = [[7] * C for _ in range(R)]
elif kind == "checker":
    g = [[(i + j) % 2 for j in range(C)] for i in range(R)]
elif kind == "snake":
    g = [[1 if i % 2 == 0 or j == (C - 1 if i % 4 == 1 else 0) else 2 for j in range(C)] for i in range(R)]
    r, c = 0, 0
elif kind == "comb":
    g = [[1 if j % 2 == 0 or i == R - 1 else 2 for j in range(C)] for i in range(R)]
    r, c = 0, 0
elif kind == "few":
    g = [[rng.randrange(2) for _ in range(C)] for _ in range(R)]
elif kind == "mostly":
    g = [[5 if rng.random() < 0.75 else 6 for _ in range(C)] for _ in range(R)]
else:
    g = [[rng.randrange(3) for _ in range(C)] for _ in range(R)]
old = g[r][c]
new = old if kind == "same" else rng.choice([v for v in range(10) if v != old])
print(R, C)
for line in g:
    print(*line)
print(r, c, new)
