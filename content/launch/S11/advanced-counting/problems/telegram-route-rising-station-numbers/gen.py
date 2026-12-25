import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "rand":
    asks = [sorted(rng.sample(range(1, n + 1), 2)) for _ in range(q)]
elif kind == "long":
    asks = [(rng.randint(1, min(3, n - 1)), n - rng.randint(0, 0)) for _ in range(q)]
elif kind == "full":
    asks = [(1, n)] * q
elif kind == "near":
    asks = []
    for _ in range(q):
        s = rng.randint(1, n - 1)
        asks.append((s, min(n, s + rng.randint(1, 3))))
elif kind == "top":
    asks = [(1, n - rng.randint(0, min(5, n - 2))) for _ in range(q)]
else:
    asks = []
    for _ in range(q):
        s = rng.randint(1, max(1, n // 1000))
        asks.append((s, rng.randint(n - n // 1000 - 1, n)))
    asks = [(s, max(t, s + 1)) for s, t in asks]
print(n, q)
for s, t in asks:
    print(s, t)
