import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
V = A[4]
print(n, T)
if kind == "random":
    rows = [(rng.randint(-V, V), rng.randint(-min(V, 10**6), min(V, 10**6))) for _ in range(n)]
elif kind == "same":
    rows = [(rng.randint(-2, 2), rng.randint(-2, 2)) for _ in range(n)]
elif kind == "concurrent":
    t = rng.randint(0, min(T, 1000))
    rows = []
    for _ in range(n):
        s = rng.randint(-V, V)
        rows.append((-s * t, s))
elif kind == "hull":
    rows = [(-((i - n // 2) ** 2) // 2, i - n // 2) for i in range(n)]
    rng.shuffle(rows)
elif kind == "allhull":
    rows = []
    start, at = 10**9, 0
    for i in range(n):
        slope = i - n // 2
        rows.append((start, slope))
        at += rng.randint(1, max(1, 2 * 10**9 // (n * n)))
        start -= at
    rng.shuffle(rows)
else:
    rows = [(rng.randint(-V, V), 5) for _ in range(n)]
for row in rows:
    print(*row)
