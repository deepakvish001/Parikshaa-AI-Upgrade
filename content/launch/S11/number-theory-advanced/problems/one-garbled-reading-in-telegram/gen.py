import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, where, shape = A[1], A[2], A[3]
p = 998244353
n = d + 3
if shape == "zero":
    base = [0]
elif shape == "const":
    base = [rng.randrange(p)]
elif shape == "low":
    base = [rng.randrange(p) for _ in range(rng.randint(1, min(d + 1, 3)))]
else:
    base = [rng.randrange(p) for _ in range(d + 1)]
if len(base) <= 40:
    y = [0] * n
    for x in range(1, n + 1):
        v = 0
        for c in reversed(base):
            v = (v * x + c) % p
        y[x - 1] = v
else:
    y = [0] * n
    ways = rng.sample(range(0, d + 1), 3)
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = p - (p // i) * inv[p % i] % p
    weights = [(k if k < 30 else rng.randint(0, 30), rng.randrange(1, p)) for k in ways] + [(rng.randint(31, 60), rng.randrange(1, p)), (d, rng.randrange(1, p))]
    for k, w in weights:
        term = 1
        for x in range(k, n):
            y[x] = (y[x] + w * term) % p
            term = term * (x + 1) % p * inv[x + 1 - k] % p
    for x in range(n):
        y[x] = (y[x] + base[0]) % p
if where != "none":
    at = {"first": 1, "last": n, "second": 2, "lastbut": n - 1, "mid": (n + 1) // 2}.get(where) or rng.randint(1, n)
    bump = rng.choice([1, p - 1, rng.randrange(1, p)])
    y[at - 1] = (y[at - 1] + bump) % p
print(d)
print(*y)
