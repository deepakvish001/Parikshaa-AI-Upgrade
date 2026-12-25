import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
side = [[rng.randint(-top, top) for _ in range(m - 1)] for _ in range(n)]
below = [[rng.randint(-top, top) for _ in range(m)] for _ in range(n - 1)]


def fill(f):
    for i in range(n):
        for j in range(m - 1):
            side[i][j] = f(0, i, j)
    for i in range(n - 1):
        for j in range(m):
            below[i][j] = f(1, i, j)


if kind == "plus":
    fill(lambda t, i, j: top)
elif kind == "minus":
    fill(lambda t, i, j: -rng.randint(1, top))
elif kind == "two":
    fill(lambda t, i, j: rng.choice([-top, top]))
elif kind == "tiny":
    fill(lambda t, i, j: rng.randint(-2, 1))
elif kind == "bait":
    # rare good pieces, and a small price for the long line that they need
    fill(lambda t, i, j: top if rng.random() < 0.2 else -max(1, top // 5))
elif kind in ("plan", "wind", "cross"):
    plot = [[0] * m for _ in range(n)]
    number = 0
    if kind == "wind":
        # windmills of 3 by 3 beds, side by side
        shape = [[1, 1, 2], [3, 4, 2], [3, 5, 5]]
        for i in range(n):
            for j in range(m):
                plot[i][j] = (i // 3) * 1000 + (j // 3) * 10 + shape[i % 3][j % 3]
    elif kind == "cross":
        for i in range(n):
            for j in range(m):
                plot[i][j] = (i // 2) * 100 + j // 2 + 1
    else:
        for i in range(n):
            for j in range(m):
                if plot[i][j]:
                    continue
                number += 1
                w = 1
                want = rng.randint(1, 4)
                while w < want and j + w < m and plot[i][j + w] == 0:
                    w += 1
                for x in range(i, min(n, i + rng.randint(1, 4))):
                    for y in range(j, j + w):
                        plot[x][y] = number
    low = max(1, top // 2)
    fill(lambda t, i, j: (1 if plot[i][j] != (plot[i + 1][j] if t else plot[i][j + 1]) else -1) * rng.randint(low, top))
print(n, m)
if m > 1:
    for row in side:
        print(*row)
for row in below:
    print(*row)
