import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "two":
    c = [rng.choice([1, 2]) for _ in range(n)]
    c = [min(v, n) for v in c]
    asks = [(min(2, n), 1) if kind == "rev" else (1, min(2, n)) for _ in range(q)]
elif kind == "big":
    half = n // 2
    c = [1] * half + [2 + i for i in range(n - half)]
    rng.shuffle(c)
    asks = []
    for k in range(q):
        other = 2 + (k % max(1, n - half))
        other = min(other, n)
        asks.append((1, other) if (k // max(1, n - half)) % 2 == 0 else (other, 1))
elif kind == "groups":
    g = max(1, int(n ** 0.5))
    c = [1 + i % g for i in range(n)]
    rng.shuffle(c)
    asks = [(1 + k % g, 1 + (k // g) % g) for k in range(q)]
else:
    top = n if kind == "wide" else min(n, rng.randint(2, 5))
    c = [rng.randint(1, top) for _ in range(n)]
    if kind == "runs":
        c.sort()
    asks = []
    for k in range(q):
        x = rng.randint(1, top) if rng.random() < 0.85 else rng.randint(1, n)
        y = x if rng.random() < 0.2 else rng.randint(1, top)
        asks.append((x, y))
        if len(asks) < q and rng.random() < 0.4:
            asks.append((y, x))
    asks = asks[:q]
print(n, len(asks))
print(*c)
for x, y in asks:
    print(x, y)
