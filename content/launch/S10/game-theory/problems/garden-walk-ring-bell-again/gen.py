import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, rate, kind = A[1], A[2], A[3], A[4]
bell = ["1" if rng.randint(1, 100) <= rate else "0" for _ in range(n)]
paths = []
if kind == "random":
    paths = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "dag":
    for _ in range(m):
        if n > 1:
            u = rng.randint(1, n - 1)
            paths.append((u, rng.randint(u + 1, n)))
elif kind == "chain":
    paths = [(i, i + 1) for i in range(1, n)]
elif kind == "ring":
    paths = [(i, i % n + 1) for i in range(1, n + 1)]
    while len(paths) < m:
        paths.append((rng.randint(1, n), rng.randint(1, n)))
elif kind == "double":
    for i in range(1, min(n, m // 2 + 1) if m else n):
        paths.append((i, i + 1))
        paths.append((i, i + 1))
elif kind == "exits":
    half = max(1, n // 2)
    for u in range(1, half + 1):
        paths.append((u, rng.randint(1, half)))
    while len(paths) < m and half < n:
        paths.append((rng.randint(1, half), rng.randint(half + 1, n)))
elif kind == "hub":
    for u in range(2, n + 1):
        paths.append((u, 1) if u % 2 else (1, u))
    while len(paths) < m:
        paths.append((rng.randint(2, n), rng.randint(2, n)) if n > 2 else (1, 1))
print(n, len(paths))
print("".join(bell))
for u, v in paths:
    print(u, v)
