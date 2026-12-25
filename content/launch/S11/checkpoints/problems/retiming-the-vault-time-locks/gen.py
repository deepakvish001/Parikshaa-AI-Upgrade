import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
T = 1000000
locks, gaps = [], []
for i in range(n):
    if kind == "small":
        locks.append((rng.randint(0, 8), rng.randint(0, 4), rng.randint(0, 4)))
    elif kind == "unit":
        locks.append((rng.randint(0, 10), 1, 1))
    elif kind == "random":
        locks.append((rng.randint(0, T), rng.randint(0, 100), rng.randint(0, 100)))
    elif kind == "decreasing":
        locks.append(((n - i) * (T // n), 100, 100))
    elif kind == "increasing":
        locks.append((i * (T // n), rng.randint(90, 100), rng.randint(90, 100)))
    elif kind == "equal":
        locks.append((T // 2, 100, 100))
    elif kind == "heavy":
        heavy = i % 50 == 49
        locks.append((0 if heavy else T - i, 100 if heavy else 1, 100 if heavy else 1))
    elif kind == "extreme":
        locks.append((T if i < n // 2 else 0, 100, 100))
    elif kind == "onesided":
        locks.append((rng.randint(0, T), 100, 0) if i % 2 else (rng.randint(0, T), 0, 100))
    elif kind == "ramp":
        locks.append((max(0, T - 10 * i), i % 100 + 1, 100 - i % 100))
    elif kind == "zigzag":
        locks.append((T if i % 2 else 0, rng.randint(1, 100), rng.randint(1, 100)))
for i in range(n - 1):
    if kind in ("small", "unit"):
        lo = rng.randint(0, 3)
        gaps.append((lo, rng.randint(lo, 3)))
    elif kind in ("random", "heavy", "zigzag", "onesided"):
        lo = rng.randint(0, 1000)
        gaps.append((lo, rng.randint(lo, 1000)))
    elif kind == "decreasing":
        gaps.append((0, rng.randint(0, 5)))
    elif kind == "extreme":
        gaps.append((1000, 1000))
    elif kind == "equal":
        gaps.append((rng.randint(1, 1000), 1000))
    else:
        gaps.append((0, 1000))
print(n)
for row in locks:
    print(*row)
for row in gaps:
    print(*row)
