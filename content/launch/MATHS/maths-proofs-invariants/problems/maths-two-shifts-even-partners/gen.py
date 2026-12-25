import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "single":
    n = 1
grid = [[0] * n for _ in range(n)]
order = perm(n)
pos = {x: i for i, x in enumerate(order)}
half = n // 2
for i in range(n):
    for j in range(i + 1, n):
        a, b = pos[i + 1], pos[j + 1]
        if kind == "empty":
            c = 0
        elif kind == "full":
            c = 1
        elif kind == "star":
            c = int(a == 0 or b == 0)
        elif kind == "path":
            c = int(abs(a - b) == 1)
        elif kind == "cycle":
            c = int(abs(a - b) in (1, n - 1))
        elif kind == "bipartite":
            c = int((a < half) != (b < half))
        elif kind == "cliques":
            c = int((a < half) == (b < half))
        elif kind == "sparse":
            c = int(rng.randrange(n) < 3)
        elif kind == "dense":
            c = int(rng.randrange(10) != 0)
        elif kind == "matching":
            c = int(a // 2 == b // 2)
        else:
            c = rng.randrange(2)
        grid[i][j] = grid[j][i] = c
print(n)
for row in grid:
    print("".join(map(str, row)))
