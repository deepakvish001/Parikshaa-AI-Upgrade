import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, W = A[1], A[2], A[3]
rows = []
for i in range(1, n + 1):
    walk = -1 if i == n else rng.randint(1, W)
    cost = rng.randint(1, 3 * W if n <= 60 else W)
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "closed" and i < n and rng.random() < 0.7:
        walk = -1
    if kind == "short":
        a = rng.randint(1, n)
        b = min(n, a + rng.randint(0, 2))
    elif kind == "wide":
        a, b = 1, n
    elif kind == "cheaplater":
        walk = -1 if i == n else rng.randint(1, max(1, W // 10))
        cost = W - (W // (n + 1)) * i if i > 1 else W
        cost = max(1, cost - rng.randint(0, 2))
        a = rng.randint(max(1, n // 2), n)
        b = rng.randint(a, n)
    elif kind == "far":
        walk = -1
        t = min(n, i + 1)
        a, b = t, t
        cost = W - rng.randint(0, min(W - 1, 100))
    elif kind == "back":
        walk = -1
        if i == 1:
            a, b, cost = n, n, W
        else:
            a, b = max(1, i - 1), max(1, i - 1)
            cost = rng.randint(max(1, W - 100), W)
    elif kind == "allwide":
        walk = -1 if i == n else W
        a, b = 1, n
        cost = rng.randint(max(1, W // 2), W)
    elif kind == "island":
        walk = -1
        b = min(b, max(a, n // 2))
        a = min(a, b)
    rows.append((walk, cost, a, b))
print(n)
for r in rows:
    print(*r)
