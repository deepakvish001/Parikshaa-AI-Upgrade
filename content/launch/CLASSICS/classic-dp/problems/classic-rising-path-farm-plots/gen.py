import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = int(A[1]), int(A[2]), A[3]
if kind == "rand":
    g = [[rng.randint(0, 10**9) for _ in range(c)] for _ in range(r)]
elif kind == "few":
    g = [[rng.randint(0, 3) for _ in range(c)] for _ in range(r)]
elif kind == "same":
    g = [[5] * c for _ in range(r)]
elif kind == "slope":
    g = [[i + j for j in range(c)] for i in range(r)]
elif kind == "back":
    g = [[(r - i) + (c - j) for j in range(c)] for i in range(r)]
elif kind == "snake":
    g = [[i * c + (j if i % 2 == 0 else c - 1 - j) for j in range(c)] for i in range(r)]
elif kind == "spiral":
    g = [[0] * c for _ in range(r)]
    x, y, dx, dy = 0, 0, 0, 1
    for v in range(r * c, 0, -1):
        g[x][y] = v
        p, q = x + dx, y + dy
        if not (0 <= p < r and 0 <= q < c) or g[p][q]:
            dx, dy = dy, -dx
            p, q = x + dx, y + dy
        x, y = p, q
elif kind == "comb":
    g = [[0] * c for _ in range(r)]
    v = 1
    for i in range(0, r, 2):
        cols = range(c) if (i // 2) % 2 == 0 else range(c - 1, -1, -1)
        for j in cols:
            g[i][j] = v
            v += 1
        if i + 1 < r:
            g[i + 1][j] = v
            v += 1
else:
    g = [[10**9 - rng.randint(0, 2) - (i + j) for j in range(c)] for i in range(r)]
print(r, c)
for row in g:
    print(*row)
