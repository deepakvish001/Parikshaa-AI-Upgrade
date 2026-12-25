import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, top, kind = A[1], A[2], A[3], A[4]
crates = [[rng.randint(0, top) for _ in range(c)] for _ in range(r)]
chance = [[rng.randint(0, 100) for _ in range(c)] for _ in range(r)]


def fill(f):
    for i in range(r):
        for j in range(c):
            chance[i][j] = f(i, j)


if kind == "half":
    fill(lambda i, j: 50)
elif kind == "sure":
    fill(lambda i, j: 100)
elif kind == "zero":
    fill(lambda i, j: 0)
elif kind == "fixed":
    fill(lambda i, j: rng.choice([0, 100]))
elif kind == "mostly":
    fill(lambda i, j: rng.choice([100, 100, 0, 50]))
elif kind == "sparse":
    fill(lambda i, j: rng.randint(1, 30))
elif kind == "dense":
    fill(lambda i, j: rng.randint(85, 99))
elif kind == "comb":
    # sure columns that only the last row can join
    fill(lambda i, j: 100 if j % 2 == 0 else (50 if i == r - 1 else 0))
elif kind == "rungs":
    # sure columns, and a few steps between them that may survive
    fill(lambda i, j: 100 if j % 2 == 0 else rng.choice([0, 0, 0, 37]))
elif kind == "nest":
    # rings inside each other, opened by rare trees
    fill(lambda i, j: 99 if min(j, c - 1 - j, i) % 2 == 0 else rng.choice([0, 0, 0, 41]))
elif kind == "snake":
    fill(lambda i, j: 99 if i % 2 == 0 or j == (c - 1 if i % 4 == 1 else 0) else 0)
elif kind == "wrap":
    # only the first and the last column can live
    fill(lambda i, j: rng.randint(60, 100) if j in (0, c - 1) else 0)
elif kind == "board":
    fill(lambda i, j: 100 if (i + j) % 2 == 0 else rng.randint(1, 60))
elif kind == "full":
    crates = [[top] * c for _ in range(r)]
    fill(lambda i, j: 99)
print(r, c)
for row in crates:
    print(*row)
for row in chance:
    print(*row)
