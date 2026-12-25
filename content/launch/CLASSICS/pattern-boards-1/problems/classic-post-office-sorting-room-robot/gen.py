import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def room(kind, size):
    if kind == "open":
        R, C = size, size
        g = [["."] * C for _ in range(R)]
    elif kind == "comb":
        R, C = size, size
        g = [["." if i == 0 or j % 2 == 0 else "#" for j in range(C)] for i in range(R)]
    elif kind == "snake":
        R, C = size, size
        g = [["." for _ in range(C)] for _ in range(R)]
        for i in range(1, R, 2):
            g[i] = ["#"] * C
            g[i][C - 1 if i % 4 == 1 else 0] = "."
    elif kind == "line":
        R, C = (1, size) if rng.random() < 0.5 else (size, 1)
        g = [["."] * C for _ in range(R)]
    elif kind == "walls":
        R, C = size, rng.randint(max(1, size - 3), size)
        g = [["#" if rng.random() < 0.45 else "." for _ in range(C)] for _ in range(R)]
    else:
        R, C = rng.randint(1, size), rng.randint(1, size)
        g = [["#" if rng.random() < 0.2 else "." for _ in range(C)] for _ in range(R)]
    return R, C, g


R, C, g = room(kind, A[2])
free = [(i, j) for i in range(R) for j in range(C) if g[i][j] == "."]
if not free:
    g[0][0] = "."
    free = [(0, 0)]
r, c = rng.choice(free)
print(R, C, r + 1, c + 1, rng.randint(0, 3))
for row in g:
    print("".join(row))
