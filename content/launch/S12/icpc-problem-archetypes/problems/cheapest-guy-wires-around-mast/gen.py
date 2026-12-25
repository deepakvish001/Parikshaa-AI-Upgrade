import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6


def point(r):
    while True:
        p = (rng.randint(-r, r), rng.randint(-r, r))
        if p != (0, 0):
            return p


rows = []
if kind == "small":
    for _ in range(n):
        p = point(2)
        rows.append((p[0], p[1], rng.randint(1, 9)))
elif kind == "wide":
    for _ in range(n):
        p = point(9)
        rows.append((p[0], p[1], rng.randint(1, 20)))
elif kind in ("lines", "cross"):
    base = [(1, 0), (0, 1), (1, 1), (2, -1)]
    pool = base[:2] if kind == "cross" else base
    for _ in range(n):
        u = rng.choice(pool)
        k = rng.choice([-2, -1, 1, 2]) if n <= 100 else rng.choice([-1, 1]) * rng.randint(1, 400000)
        rows.append((u[0] * k, u[1] * k, rng.randint(1, 9) if n <= 100 else rng.randint(10**9 - 10**6, 10**9)))
elif kind == "half":
    r = 3 if n <= 100 else big
    for _ in range(n):
        p = point(r)
        rows.append((p[0], abs(p[1]), rng.randint(1, 50)))
elif kind == "trap":
    r = 4 if n <= 100 else big
    for k in range(n):
        p = point(r)
        if k < 3:
            p = [(r, 1), (-r, 1), (1, -r)][k]
            rows.append((p[0], p[1], 100))
        else:
            rows.append((p[0], max(1, abs(p[1])), rng.randint(200, 900)))
    rows.append((r // 2 + 1, 2, 1))
    rows = rows[:n] if len(rows) > 30000 else rows
elif kind == "over":
    r = 3 if n <= 100 else big
    for _ in range(n):
        p = point(r)
        rows.append((p[0], p[1], rng.randint(10**9 - 1000, 10**9)))
elif kind == "needle":
    for k in range(n - 2):
        rows.append((big - k, big - k - 1, rng.randint(1, 10**6)))
    rows.append((-big, -big + 1, 10**9))
    rows.append((-big + 3, -big + 1, 10**9))
else:
    for _ in range(n):
        p = point(big)
        rows.append((p[0], p[1], rng.randint(10**6, 10**9)))
rng.shuffle(rows)
print(len(rows))
for row in rows:
    print(*row)
