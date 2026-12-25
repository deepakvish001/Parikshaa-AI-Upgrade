import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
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
    fill(lambda i, j: rng.choice([0, 100, 100]))
elif kind == "mostly":
    fill(lambda i, j: rng.choice([100, 100, 0, 50]))
elif kind == "sparse":
    fill(lambda i, j: rng.randint(1, 30))
elif kind == "dense":
    fill(lambda i, j: rng.randint(85, 99))
elif kind == "bridge":
    # a full row, and single traders below its ends
    fill(lambda i, j: rng.choice([100, 99]) if i % 3 == 0 or j in (0, c - 1) else rng.choice([0, 0, 7]))
elif kind == "comb":
    fill(lambda i, j: 97 if j % 2 == 0 else rng.choice([0, 0, 60]))
elif kind == "board":
    fill(lambda i, j: 100 if (i + j) % 2 == 0 else rng.randint(1, 60))
elif kind == "wrap":
    fill(lambda i, j: rng.randint(60, 100) if j in (0, c - 1) else 0)
elif kind == "stars":
    # one trader in the middle that many neighbours want
    fill(lambda i, j: 100 if i % 3 == 1 or j % 3 == 1 else rng.choice([0, 0, 30]))
elif kind == "rare":
    fill(lambda i, j: rng.choice([1, 99]))
print(r, c)
for row in chance:
    print(*row)
