import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, a, b, kind = A[1:6]
g = [[0] * C for _ in range(R)]
if kind == "random":
    g = [[rng.randint(0, 1) for _ in range(C)] for _ in range(R)]
elif kind == "full":
    g = [[1] * C for _ in range(R)]
elif kind == "few":
    for _ in range(max(1, R * C // 12)):
        g[rng.randrange(R)][rng.randrange(C)] = 1
elif kind in ("clear", "one"):
    for _ in range(R * C // 2 + 3):
        if rng.randint(0, 1):
            i, j = rng.randrange(R), rng.randint(0, C - a)
            for t in range(a):
                g[i][j + t] ^= 1
        else:
            i, j = rng.randint(0, R - b), rng.randrange(C)
            for t in range(b):
                g[i + t][j] ^= 1
    if kind == "one":
        g[rng.randrange(R)][rng.randrange(C)] ^= 1
elif kind == "diag":
    g = [[1 if (i % b - j % a) % 3 == 0 else 0 for j in range(C)] for i in range(R)]
elif kind == "checker":
    g = [[(i + j) % 2 for j in range(C)] for i in range(R)]
print(R, C, a, b)
for row in g:
    print("".join(map(str, row)))
