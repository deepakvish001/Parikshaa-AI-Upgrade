import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, limit, q, kind = A[1], A[2], A[3], A[4]
print(n, limit, q)
for _ in range(q):
    t = 2 if kind == "base" else 1 if kind == "own" else rng.randint(1, 2)
    m = rng.randint(1, n)
    if kind == "strangers" or rng.randint(1, 8) == 1:
        m = rng.choice([0, -1, n + 1, -10**6, 10**6])
    if kind == "lend":
        k = rng.randint(1, max(1, limit // 4))
    elif kind == "tie":
        k = limit + rng.randint(1, 2)
    else:
        k = rng.randint(1, limit + 3)
    print(t, m, k)
