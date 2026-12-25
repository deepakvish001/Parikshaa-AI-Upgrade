import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
t = [rng.randint(1, 10**4) for _ in range(n)]
a = [rng.randint(1, 100) for _ in range(n)]
if kind == "sure":
    a = [100] * n
elif kind == "hard":
    a = [1] * n
elif kind == "same":
    t = [10**4] * n
    a = [rng.choice([1, 99])] * n
elif kind == "half":
    a = [50] * n
    t = [rng.randint(1, 3) for _ in range(n)]
jobs = []
for _ in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    if kind == "long":
        l, r = rng.randint(1, min(3, n)), n - rng.randint(0, min(3, n) - 1)
        r = max(l, r)
    elif kind == "single":
        r = l
    jobs.append((l, r))
print(n, q)
print(*t)
print(*a)
for l, r in jobs:
    print(l, r)
