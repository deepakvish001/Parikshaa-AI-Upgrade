import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
print(n, m)
h = [rng.randint(0, 5) for _ in range(n + 1)]
rate = {"clean": 0, "noisy": 0.25, "rare": 0.002, "few": 0.05, "half": 0}.get(kind, 0)
for i in range(m):
    a, b = rng.randint(1, n), rng.randint(1, n)
    d = h[a] - h[b]
    if rng.random() < rate:
        d += rng.choice([-1, 1])
    if kind == "bad":
        a = b = rng.randint(1, n)
        d = rng.choice([1, -5])
    elif kind == "pair":
        a, b = 1, min(2, n)
        d = 0 if a == b else (1 if (i // 3) % 2 else 2)
    elif kind == "steep":
        a = i % max(1, n - 1) + 1
        b = min(n, a + 1)
        d = 0 if a == b else 10**9
    elif kind == "half" and i == m // 2:
        b, d = a, 1
    elif kind == "cycle":
        a = i % n + 1
        b = a % n + 1
        d = 1 - n if a == n else 1
        if a == b:
            d = 0
    print(a, b, d)
