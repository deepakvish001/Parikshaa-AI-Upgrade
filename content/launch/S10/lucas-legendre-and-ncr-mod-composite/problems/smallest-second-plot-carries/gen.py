import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def is_prime(x):
    return x >= 2 and all(x % d for d in range(2, int(x ** 0.5) + 1))
def fit(p):
    e, q = 0, 1
    while q * p <= 10**9:
        q *= p
        e += 1
    return e
rows = []
if kind in ("small", "zeros", "near"):
    for _ in range(rng.randint(1, 8)):
        p = rng.choice([2, 3, 5, 7])
        e = rng.randint(0, {2: 7, 3: 4, 5: 3, 7: 2}[p])
        if kind == "zeros":
            a = p ** rng.randint(1, 3) * rng.randint(1, 5)
            B = rng.randint(0, 100)
        elif kind == "near":
            a = rng.randint(1, 100)
            B = max(0, p ** rng.randint(1, 5) + rng.randint(-2, 2))
        else:
            a = rng.randint(1, 200)
            B = rng.randint(0, 200)
        rows.append((a, B, p, e))
elif kind == "large":
    for _ in range(20):
        p = rng.choice([2, 3, 5, 101, 31607, 999983, 999999937])
        rows.append((rng.randint(1, 10**9), rng.randint(0, 10**9), p, rng.randint(1, fit(p))))
elif kind == "deep":
    for _ in range(20):
        p = rng.choice([2, 3])
        v = rng.randint(fit(p) // 2, fit(p))
        a = p ** v * rng.randint(1, max(1, 10**9 // p ** v))
        rows.append((min(a, 10**9 - 10**9 % (p ** v)), rng.randint(0, 10**9), p, fit(p)))
elif kind == "huge":
    rows = [(1, rng.randint(0, 5), 999999937, 1) for _ in range(20)]
else:
    for _ in range(20):
        p = rng.choice([2, 3, 5, 7])
        rows.append((10**9 - rng.randint(0, 50), 10**9 - rng.randint(0, 50), p, fit(p)))
print(len(rows))
for r in rows:
    print(*r)
