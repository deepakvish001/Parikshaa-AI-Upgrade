import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("two", "one", "three", "pairs"):
    pool = list(range(1, {"one": 1, "two": 2, "three": 3, "pairs": max(1, n // 2)}[kind] + 1))
elif kind == "distinct":
    pool = rng.sample(range(1, 10**9), 2 * n)
elif kind in ("random", "wide", "spread"):
    pool = rng.sample(range(1, 10**9), {"random": max(1, n // 4), "wide": n, "spread": n // 2 + 1}[kind])
else:
    pool = [10**9, 999999999, 999999998, 5]
cases = [rng.choice(pool) for _ in range(n)]
if kind == "spread":
    half = rng.sample(range(1, 10**9), (n + 1) // 2)
    cases = (half + half)[:n]
    pool = half
print(n, q)
print(*cases)
changes = 0.5
if kind in ("wide", "spread"):
    changes = 0.4
for i in range(q):
    if rng.random() < changes:
        print(1, rng.randint(1, n), rng.choice(pool))
    else:
        if kind in ("wide", "spread", "random", "few") and n > 100:
            l, r = rng.randint(1, n // 20), rng.randint(n - n // 20, n)
        else:
            l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, l, r)
