import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]


def loops(sizes):
    nxt = [0] * (n + 1)
    at = 1
    for size in sizes:
        for i in range(size):
            nxt[at + i] = at + (i + 1) % size
        at += size
    for v in range(at, n + 1):
        nxt[v] = v
    return nxt


if kind == "random":
    nxt = [0] + [rng.randint(1, n) for _ in range(n)]
elif kind == "ring":
    nxt = loops([n])
elif kind == "rings":
    first = max(1, n // 2)
    nxt = loops([first, n - first])
elif kind == "self":
    nxt = [0] + [v if rng.random() < 0.3 else rng.randint(1, max(1, v // 2 + 1)) for v in range(1, n + 1)]
elif kind == "tail":
    nxt = [0] + [v + 1 if v < n else n for v in range(1, n + 1)]
elif kind == "twotails":
    nxt = [0] + [v + 2 if v + 2 <= n else n for v in range(1, n + 1)]
elif kind == "rho":
    back = max(1, n - max(1, n // 100))
    nxt = [0] + [v + 1 if v < n else back for v in range(1, n + 1)]
else:
    hub = max(1, n // 10)
    nxt = [0] * (n + 1)
    for v in range(1, n + 1):
        nxt[v] = v % hub + 1 if v <= hub else rng.randint(1, v - 1)
print(n, q)
print(*nxt[1:])
for i in range(q):
    a = rng.randint(1, n)
    b = a if rng.random() < 0.15 else rng.randint(1, n)
    pick = rng.random()
    if n > 1000:
        if kind in ("tail", "twotails"):
            a, b = rng.randint(1, 30), rng.randint(1, 30)
            d = rng.choice([0, 1, 2, rng.randint(0, 60)])
        else:
            d = rng.randint(0, 10**9) if pick < 0.5 else (10**9 - rng.randint(0, 100) if pick < 0.7 else rng.randint(0, n))
    else:
        d = 0 if pick < 0.3 else (rng.randint(0, n) if pick < 0.75 else (rng.randint(0, 3 * n) if pick < 0.9 else rng.randint(10**8, 10**9)))
    print(a, b, d)
