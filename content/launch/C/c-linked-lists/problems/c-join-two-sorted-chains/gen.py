import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "mix":
    n = rng.randint(0, n)
    m = rng.randint(0, m)
big = 10**9
if kind == "same":
    a, b = [5] * n, [5] * m
elif kind == "low":
    a = [rng.randint(-big, -1) for _ in range(n)]
    b = [rng.randint(1, big) for _ in range(m)]
elif kind == "high":
    a = [rng.randint(1, big) for _ in range(n)]
    b = [rng.randint(-big, -1) for _ in range(m)]
elif kind == "big":
    a = [rng.randint(-big, big) for _ in range(n)]
    b = [rng.randint(-big, big) for _ in range(m)]
else:
    a = [rng.randint(-3, 3) for _ in range(n)]
    b = [rng.randint(-3, 3) for _ in range(m)]
print(n, *sorted(a))
print(m, *sorted(b))
