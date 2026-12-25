import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
small = n < 100
top = 5 if small else 10**6
k = rng.randint(0, 3 if small else 8)
faulty = ["0"] * n
belts = []
limit = None if small else 30000
def add(u, v, w=None):
    belts.append((u, v, rng.randint(1, top) if w is None else w))
if kind in ("random", "allfaulty", "free", "zerok"):
    share = {"allfaulty": 1.0, "free": 0.0}.get(kind, 0.4)
    faulty = ["1" if rng.random() < share else "0" for _ in range(n)]
    for i in range(1, n):
        add(i, i + 1)
    for _ in range(rng.randint(0, 2 * n)):
        add(rng.randint(1, n), rng.randint(1, n))
    if kind == "zerok":
        k = 0
elif kind in ("chain", "slow"):
    heavy = top if kind == "slow" else None
    for i in range(n - 1, 0, -1):
        add(i, i + 1, heavy)
        if rng.random() < 0.3 and i + 2 <= n:
            add(i, i + 2, heavy)
            faulty[i - 1] = "1"
    for i in range(2, n, 7):
        add(i, rng.randint(1, i), heavy)
elif kind in ("traps", "tight"):
    if small:
        k = rng.randint(1, 3)
    count = k if kind == "traps" else k + 1
    spots = set(rng.sample(range(1, n), min(count, n - 1)))
    for i in range(1, n):
        add(i, i + 1)
        if i in spots:
            faulty[i - 1] = "1"
            add(i, rng.randint(1, i))
    if rng.random() < 0.5 and n > 2:
        add(1, n, min(top * n, 10**6))
elif kind == "dag":
    faulty = ["1" if rng.random() < 0.5 else "0" for _ in range(n)]
    for i in range(1, n):
        add(i, rng.randint(i + 1, min(n, i + 4)))
        for _ in range(rng.randint(0, 2)):
            add(i, rng.randint(i + 1, n))
elif kind == "dead":
    faulty = ["1" if rng.random() < 0.5 else "0" for _ in range(n)]
    for i in range(1, n):
        add(i, i + 1)
        if rng.random() < 0.25:
            add(i, rng.randint(1, n))
    for v in rng.sample(range(1, n + 1), max(1, n // 20)):
        if v not in (1, n):
            belts = [b for b in belts if b[0] != v]
if limit is not None and len(belts) > limit:
    belts = belts[:limit]
print(n, len(belts), k)
print("".join(faulty))
for u, v, w in belts:
    print(u, v, w)
