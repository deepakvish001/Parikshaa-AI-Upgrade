import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind = A[1], A[2], A[3]
def noise(p):
    return [["*" if rng.random() < p else "." for _ in range(C)] for _ in range(R)]
g = noise(0)
r, c = rng.randrange(R), rng.randrange(C)
if kind == "empty":
    r, c = R - 1, C - 1
elif kind == "dense":
    g = noise(0.6)
elif kind == "random":
    g = noise(0.15)
elif kind == "sparse":
    g = noise(0.04)
elif kind == "rare":
    g = noise(0.0005)
    r, c = R - 1, C - 1
elif kind == "mine":
    g = noise(0.3)
    g[r][c] = "*"
elif kind == "number":
    g = noise(0.1)
    g[r][c] = "."
    g[r][c - 1 if c > 0 else min(c + 1, C - 1)] = "*" if C > 1 else "."
elif kind == "diagonal":
    for i in range(min(R, C)):
        g[i][C - 1 - i] = "*"
    r, c = 0, 0
elif kind == "snake":
    for i in range(3, R, 4):
        for j in range(C):
            gap = j >= C - 3 if i % 8 == 3 else j < 3
            if not gap:
                g[i][j] = "*"
    r, c = 0, 0
elif kind == "walls":
    for i in range(R):
        g[i][C // 2] = "*"
    r, c = R - 1, C - 1
if kind not in ("mine", "dense", "random", "sparse"):
    g[r][c] = "."
print(R, C)
for line in g:
    print("".join(line))
print(r, c)
