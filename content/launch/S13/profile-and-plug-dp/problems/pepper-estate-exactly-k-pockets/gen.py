import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, k, top, kind = A[1], A[2], A[3], A[4], A[5]
profit = [[rng.randint(-top, top) for _ in range(c)] for _ in range(r)]


def sign(f):
    for i in range(r):
        for j in range(c):
            x = rng.randint(max(1, top // 2), top)
            profit[i][j] = x if f(i, j) else -x


if kind == "gain":
    profit = [[rng.randint(1, top) for _ in range(c)] for _ in range(r)]
elif kind == "loss":
    profit = [[-rng.randint(1, top) for _ in range(c)] for _ in range(r)]
elif kind == "few":
    profit = [[rng.choice([-1, 1]) for _ in range(c)] for _ in range(r)]
elif kind == "holes":
    # losses at places that can be pockets
    sign(lambda i, j: not (i % 2 == 1 and j % 2 == 1))
elif kind == "diag":
    # losses that touch only at corners
    sign(lambda i, j: not (0 < i < r - 1 and 0 < j < c - 1 and (i + j) % 2 == 0))
elif kind == "comb":
    sign(lambda i, j: j % 2 == 0 or i == r - 1)
elif kind == "cup":
    sign(lambda i, j: j % 2 == 0 or i == 0)
elif kind == "ring":
    sign(lambda i, j: min(i, j, r - 1 - i, c - 1 - j) % 2 == 0)
elif kind == "islands":
    # good parts far from each other
    sign(lambda i, j: i % 4 < 2 and j not in (c // 2,))
elif kind == "board":
    sign(lambda i, j: (i + j) % 2 == 0)
elif kind == "flat":
    profit = [[top] * c for _ in range(r)]
elif kind == "deep":
    profit = [[-top] * c for _ in range(r)]
print(r, c, k)
for row in profit:
    print(*row)
