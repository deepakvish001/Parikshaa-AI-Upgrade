import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "flat":
    g = [[7] * m for _ in range(n)]
elif kind == "flatmax":
    g = [[100000] * m for _ in range(n)]
elif kind in ("small", "two", "large"):
    hi = {"small": 4, "two": 1, "large": 100000}[kind]
    g = [[rng.randint(0, hi) for _ in range(m)] for _ in range(n)]
elif kind == "bowl":
    g = [[min(r, c, n - 1 - r, m - 1 - c) for c in range(m)] for r in range(n)]
elif kind == "hill":
    g = [[n + m - min(r, c, n - 1 - r, m - 1 - c) for c in range(m)] for r in range(n)]
elif kind == "slope":
    g = [[r + c for c in range(m)] for r in range(n)]
elif kind == "checker":
    g = [[(r + c) % 2 for c in range(m)] for r in range(n)]
else:
    g = [[100000] * m for _ in range(n)]
    step = 0
    row = 1
    right = True
    while row < n - 1:
        for c in (range(1, m - 1) if right else range(m - 2, 0, -1)):
            g[row][c] = step // 3
            step += 1
        if row + 2 < n - 1:
            g[row + 1][m - 2 if right else 1] = step // 3
            step += 1
        right = not right
        row += 2
    if n > 2 and m > 2:
        g[1][0] = 0
print(n, m)
for row_values in g:
    print(*row_values)
