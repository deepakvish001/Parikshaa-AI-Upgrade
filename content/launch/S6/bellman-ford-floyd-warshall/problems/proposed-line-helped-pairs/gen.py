import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the fifth argument):
# "islands": the grid is in pieces; "ties": the new line often only equals the old chain;
# "copies": every cheap line is followed by dearer parallel ones, and some proposals have a = b.
if A[4] in ("islands", "ties", "copies"):
    n, m, q, mode = A[1], A[2], A[3], A[4]
    rows, asks = [], []
    if mode == "islands":
        rows = [(i, i + 1, 10**6) for i in range(1, n) if i % 10]
        while len(rows) < m:
            u = rng.randint(1, n)
            rows.append((u, u, rng.randint(1, 10**6)))
        asks = [(rng.randint(1, n), rng.randint(1, n), rng.randint(1, 10**6)) for _ in range(q)]
    elif mode == "ties":
        rows = [(1, i, 2) for i in range(2, n + 1)]
        while len(rows) < m:
            rows.append((rng.randint(2, n), rng.randint(2, n), rng.choice((4, 5))))
        asks = [(rng.randint(1, n), rng.randint(1, n), rng.choice((2, 3, 4))) for _ in range(q)]
    else:
        rows = [(i + 1, i, 10) for i in range(1, n)]
        while len(rows) < m:
            i = rng.randint(1, n - 1)
            rows.append((i, i + 1, rng.randint(1000, 10**6)))
        for _ in range(q):
            a = rng.randint(1, n)
            asks.append((a, a if rng.random() < 0.1 else rng.randint(1, n), rng.randint(1, 500)))
    print(n, len(rows), q)
    for r in rows + asks:
        print(*r)
    sys.exit()

n, m, q, top = A[1], A[2], A[3], A[4]
print(n, m, q)
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, max(1, top // 2)))
