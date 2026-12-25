import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
P, Q = 5000, 5000
K = rng.randint(1, max(1, n // 4))
if kind in ("small", "kone", "kall"):
    P, Q = rng.randint(1, 6), rng.randint(1, 6)
    rows = [(rng.randint(1, 6), rng.randint(1, 6)) for _ in range(n)]
    if kind == "kone":
        K = 1
    elif kind == "kall":
        K = n
    else:
        K = rng.randint(1, n)
elif kind == "exact":
    P, Q = 7, 3
    rows = [(7, 3)] * n
elif kind == "swing":
    P, Q = 4, 4
    rows = [((3, 5)[i % 2], (5, 3)[i % 2]) for i in range(n)]
    K = rng.randint(1, min(n, 6))
elif kind == "allpass":
    rows = [(rng.randint(5000, 10000), rng.randint(5000, 10000)) for _ in range(n)]
    K = 1
elif kind == "nonepass":
    P, Q = 10000, 1
    rows = [(rng.randint(1, 9999), rng.randint(1, 10000)) for _ in range(n)]
elif kind == "half":
    rows = [(rng.randint(5000, 10000), rng.randint(1, 10000)) if i < n // 2 else (rng.randint(1, 5000), rng.randint(5000, 10000)) for i in range(n)]
elif kind == "edgevalues":
    rows = [(rng.choice((1, 10000)), rng.choice((1, 10000))) for _ in range(n)]
    K = rng.randint(1, 5 if n > 5 else 1)
elif kind == "rise":
    P, Q = 1, 1
    rows = [(10000, 10000)] * n
    K = 1
else:
    rows = [(rng.randint(1, 10000), rng.randint(1, 10000)) for _ in range(n)]
print(n, K, P, Q)
for a, b in rows:
    print(a, b)
