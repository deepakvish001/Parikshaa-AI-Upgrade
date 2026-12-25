import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, T, kind = A[1], A[2], A[3], A[4]
if T < 0:
    T = 10**18 - rng.randrange(1000)
g = [["."] * C for _ in range(R)]
wall, pad = {"open": (0, 0), "walls": (30, 0), "pads": (0, 30), "mixed": (15, 15), "dense": (55, 10), "few": (2, 3), "bigpads": (8, 4)}.get(kind, (10, 10))
for i in range(R):
    for j in range(C):
        x = rng.randrange(100)
        if x < wall:
            g[i][j] = "#"
        elif x < wall + pad:
            g[i][j] = "*"
g[rng.randrange(R)][rng.randrange(C)] = "S"
print(R, C, T)
for row in g:
    print("".join(row))
