import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m = A[1], A[2], A[3]
top = 4 * (n + m)
w = rng.randint(0, 6)
if kind == "big":
    top = 10**9
    w = rng.randint(1, 10**9 // n * 2)
elif kind == "dense":
    top = 2 * n + 5
    w = rng.randint(0, 3)
elif kind == "zero":
    w = 0
    top = 2 * n + 5
elif kind == "huge":
    top = 10**9
    w = 10**9
d = sorted(rng.sample(range(top + 1), n))
a = sorted(rng.randint(0, top) for _ in range(m))
if kind == "early":
    d = [x + 10**8 for x in d]
    a = sorted(rng.randint(0, 10**8) for _ in range(m))
    w = 10**9 - 2 * 10**8
elif kind == "late":
    a = sorted(d[-1] + rng.randint(0, 10) for _ in range(m))
    w = 5
elif kind == "edge":
    w = rng.randint(1, 1000)
    d = [2000 * i for i in range(n)]
    a = sorted((rng.choice(d) + w + rng.randint(0, 1)) for _ in range(m))
elif kind == "exact":
    a = sorted(rng.choice(d) for _ in range(m))
    w = 0
print(n, m, w)
print(*d)
if m:
    print(*a)
