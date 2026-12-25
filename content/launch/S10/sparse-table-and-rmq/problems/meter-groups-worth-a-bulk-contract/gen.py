import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, kind = A[1], A[2], A[3]
if kind == "small":
    a = [rng.choice([1, 2, 3, 4, 6, 12, 24]) for _ in range(n)]
elif kind == "equal":
    a = [rng.choice([6, 10**9])] * n
elif kind == "halving":
    a = []
    while len(a) < n:
        e = rng.randint(1, 29)
        a.extend(1 << k for k in range(29, 29 - e, -1))
    a = a[:n]
elif kind == "shared":
    d = rng.randint(2, 7) if n <= 50 else rng.randint(1000, 10000)
    a = [d * rng.choice([1, 2, 4, 8, 16, 3, 5]) for _ in range(n)]
    for _ in range(n // 1000):
        a[rng.randrange(n)] = rng.randint(1, 10**9)
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n, t)
print(*a)
