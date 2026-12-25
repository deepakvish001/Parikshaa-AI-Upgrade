import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
T = 10**18
if kind in ("small", "tiny", "deep"):
    p = rng.choice([2, 3] if kind == "tiny" else [2, 3, 5, 7] if kind == "small" else [2, 3])
    rows = []
    for _ in range(rng.randint(1, 8)):
        n = rng.randint(0, 80)
        if kind == "deep":
            n = max(0, p ** rng.randint(1, 4) + rng.randint(-2, 2))
        K = rng.choice([rng.randint(0, n), n, max(0, n - 1)])
        rows.append((n, K))
elif kind == "large":
    p = rng.choice([2, 3, 101, 99991])
    rows = []
    for _ in range(20000):
        n = rng.randint(T // 2, T)
        rows.append((n, rng.randint(0, n)))
else:
    p = 2 if kind == "walk2" else 3 if kind == "walk3" else 99991
    rows = []
    q = 1
    while q * p <= T:
        q *= p
    for i in range(20000):
        if p == 99991:
            n = q * rng.randint(1, T // q) + rng.randint(0, 5) * p + rng.randint(p // 2, p - 1)
            n = min(n, T)
            rows.append((n, n - rng.randint(1, 10**6)))
        else:
            n = q + rng.randint(0, 3)
            rows.append((n, n - 4 - (i % 3)))
print(len(rows), p)
for r in rows:
    print(*r)
