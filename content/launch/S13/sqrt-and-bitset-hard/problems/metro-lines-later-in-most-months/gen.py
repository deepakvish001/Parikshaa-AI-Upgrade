import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, t, kind, top = A[1], A[2], A[3], A[4], A[5]
print(n, m, t)
if kind == "order":
    # the same order in each month, but for a few swaps
    base = sorted(rng.randint(0, top) for _ in range(n))
    cols = []
    for d in range(m):
        col = base[:] if d % 2 == 0 else base[::-1]
        for _ in range(n // 5):
            i, j = rng.randrange(n), rng.randrange(n)
            col[i], col[j] = col[j], col[i]
        cols.append(col)
    for x in range(n):
        print(*(cols[d][x] for d in range(m)))
elif kind == "same":
    for x in range(n):
        print(*[top if rng.random() < 0.9 else rng.randint(0, top) for _ in range(m)])
elif kind == "steps":
    for x in range(n):
        print(*[x * top // n for _ in range(m)])
else:
    for x in range(n):
        print(*[rng.randint(0, top) for _ in range(m)])
