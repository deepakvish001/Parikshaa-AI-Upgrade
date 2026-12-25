import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]


def row_from(pool, c):
    return sorted(rng.choice(pool) for _ in range(c))


if kind == "tiny":
    rows = [row_from(range(1, 5), c) for _ in range(r)]
elif kind == "spread":
    rows = [row_from(range(1, 30), c) for _ in range(r)]
elif kind == "planted":
    v = rng.randint(1, 40)
    rows = [sorted([v] + [rng.randint(1, 40) for _ in range(c - 1)]) for _ in range(r)]
elif kind == "missing":
    rows = [row_from(range(1, 9), c) for _ in range(r)]
    if r > 1:
        rows[r // 2] = row_from(range(20, 25), c)
elif kind == "same":
    v = rng.randint(1, 10**6)
    rows = [[v] * c for _ in range(r)]
elif kind == "copies":
    rows = [[1] * c] + [sorted([2] * c) for _ in range(r - 1)]
    for i in range(r):
        rows[i][-1] = 9
elif kind == "oddeven":
    rows = [[2 * j + 1 + (i % 2) for j in range(c)] for i in range(r)]
elif kind == "oddmeet":
    rows = [[2 * j + 1 + (i % 2) for j in range(c)] for i in range(r)]
    for i in range(r):
        rows[i][-1] = 900000
elif kind == "high":
    rows = [[999999 - (c - 1 - j) * 2 - (i % 2) for j in range(c - 1)] + [10**6] for i in range(r)]
else:
    rows = [row_from(range(1, 10**6 + 1), c) for _ in range(r)]
print(r, c)
for row in rows:
    print(*row)
