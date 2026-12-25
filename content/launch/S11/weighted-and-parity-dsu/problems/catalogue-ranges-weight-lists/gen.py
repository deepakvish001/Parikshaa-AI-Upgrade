import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
small = n <= 8
truth = [0] * (n + 1)
ranges = []
for i in range(1, n + 1):
    if small:
        lo = rng.randint(1, 4)
        hi = lo + rng.randint(0, 3)
        truth[i] = rng.randint(lo, hi)
    elif kind in ("chain", "rchain"):
        truth[i] = 1000 + i * 3 if kind == "chain" else 1000 + (n - i) * 3
        lo, hi = max(1, truth[i] - rng.randint(0, 10**6)), truth[i] + rng.randint(0, 10**6)
    elif kind == "far":
        truth[i] = 10**9 - 5 if i % 2 else 5
        lo, hi = max(1, truth[i] - 4), min(10**9, truth[i] + 4)
    elif kind == "wide":
        truth[i] = rng.randint(1, 1000)
        lo, hi = 1, 10**9
    elif kind == "point":
        truth[i] = rng.randint(1, 10**9)
        lo, hi = truth[i], truth[i] if rng.random() < 0.5 else min(10**9, truth[i] + 3)
    else:
        truth[i] = rng.randint(400000000, 600000000)
        lo, hi = truth[i] - rng.randint(0, 10**8), truth[i] + rng.randint(0, 10**8)
    ranges.append((lo, hi))
for lo, hi in ranges:
    print(lo, hi)
for i in range(q):
    if kind in ("chain", "rchain", "far"):
        if i < n - 1:
            a, b = i + 1, i + 2
            if kind == "rchain":
                a, b = b, a
        else:
            a, b = (1, 2) if i % 2 == 0 else (rng.randint(1, n), 1)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    d = truth[b] - truth[a]
    lie = 0.05 if kind in ("chain", "rchain", "far", "wide") else 0.3
    if rng.random() < lie and not (kind in ("chain", "rchain") and i < n - 1):
        d += rng.choice([-2, -1, 1, 2, 10**6, -(10**6)]) if not small else rng.randint(-3, 3)
    if kind == "random" and small and rng.random() < 0.5:
        d = rng.randint(-3, 3)
    print(a, b, max(-10**9, min(10**9, d)))
