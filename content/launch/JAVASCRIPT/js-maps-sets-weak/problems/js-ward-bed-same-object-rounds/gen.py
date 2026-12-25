import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, size, kind = A[1], A[2], A[3]
print(d)
pool = {"glue": [(1, 23), (12, 3), (1, 1), (11, 1), (1, 11), (12, 31), (123, 1)], "sum": [(1, 100), (2, 1), (2, 100), (3, 1), (1, 200), (3, 1000), (13, 1)]}.get(kind)
if pool is None:
    top = {"few": 2, "wide": 1000}.get(kind, 4)
    pool = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(max(2, size))]
for day in range(d):
    m, k = rng.randint(0, size), rng.randint(0, size)
    if kind in ("full", "wide", "one"):
        m = k = size
    a = [rng.choice(pool) for _ in range(m)]
    b = [rng.choice(pool) for _ in range(k)]
    if kind == "wide":
        a = [(rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(m)]
        b = a[: k // 2] + [(rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(k - k // 2)]
    for group in (a, b):
        print(len(group), *[x for p in group for x in p])
