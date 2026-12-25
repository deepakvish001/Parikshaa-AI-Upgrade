import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, m, k, kind = A[1], A[2], A[3], A[4], A[5]
size = 1 << m
if kind == "same":
    x = rng.randrange(size)
    a = [x] * n
elif kind == "units":
    a = []
    for j in range(m):
        a += [1 << j] * min(1 << j, max(1, n - len(a)))
        if len(a) >= n:
            break
    a = (a + [1 << (m - 1)] * n)[:n]
elif kind == "idle":
    a = [0 if rng.random() < 0.5 else rng.randrange(size) for _ in range(n)]
elif kind == "dup":
    pool = [rng.randrange(size) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "basis":
    a = [1 << (i % m) for i in range(n)]
else:
    a = [rng.randrange(size) for _ in range(n)]
rng.shuffle(a)
if q >= size:
    t = list(range(size)) + [rng.randrange(size) for _ in range(q - size)]
else:
    t = [rng.randrange(size) for _ in range(q)]
    t[0] = a[0]
print(n, q, m, k)
print(*a)
print(*t)
