import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, W = A[2], A[3]
rows = []
for i in range(n):
    if kind == "small":
        lo = rng.randint(1, W + 1)
        hi = rng.randint(lo, lo + rng.randint(0, W))
        fee = rng.randint(0, 20)
        rate = rng.randint(1, 5)
    elif kind == "fixed":
        lo = hi = rng.randint(1, max(1, W))
        fee = rng.randint(0, 9)
        rate = rng.randint(1, 4)
    elif kind == "bigmin":
        lo = rng.randint(W // 2 + 1, W + 1)
        hi = rng.randint(lo, lo + 3)
        fee = rng.randint(0, 9)
        rate = rng.randint(1, 4)
    elif kind == "short":
        lo = 1
        hi = max(1, W // (n + 1))
        fee = rng.randint(0, 9)
        rate = rng.randint(1, 4)
    elif kind == "exactsum":
        hi = W // n + (1 if i < W % n else 0)
        hi = max(1, hi)
        lo = rng.randint(1, hi)
        fee = rng.randint(0, 100)
        rate = rng.randint(1, 100)
    elif kind == "rand":
        lo = rng.randint(1, max(1, W // 4))
        hi = rng.randint(lo, W)
        fee = rng.randint(0, 100000)
        rate = rng.randint(1, 1000)
    elif kind == "dear":
        lo = rng.randint(1, max(1, W // 100))
        hi = rng.randint(max(lo, W // 50), max(lo, W // 30))
        fee = rng.randint(9 * 10**7, 10**8)
        rate = rng.randint(9 * 10**4, 10**5)
    elif kind == "wide":
        lo = 1
        hi = 10000
        fee = rng.randint(10**7, 10**8)
        rate = rng.randint(100, 10**5)
    else:
        lo = rng.randint(W // (n // 2 + 1) + 1, W // 8 + 2)
        lo = min(lo, 10000)
        hi = min(10000, lo + rng.randint(0, 20))
        fee = rng.randint(0, 10**6)
        rate = rng.randint(1, 1000)
    rows.append((min(lo, 10000), min(hi, 10000), fee, rate))
print(n, W)
for row in rows:
    print(*row)
