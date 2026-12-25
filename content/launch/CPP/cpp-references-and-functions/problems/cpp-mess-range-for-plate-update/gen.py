import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 8 if kind in ("small", "guess", "zero") else 100
print(n, q)
print(*[0 if kind == "zero" else 100 if kind == "big" else rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    k = 1 if kind == "big" else rng.choice([1, 2, 3])
    if kind == "guess":
        k = rng.choice([3, 3, 1])
    x = 100 if kind == "big" else rng.randint(0, top)
    print(k, x)
