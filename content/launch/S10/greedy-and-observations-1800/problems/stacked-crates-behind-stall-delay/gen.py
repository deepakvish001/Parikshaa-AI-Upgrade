import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
T = 10**6 if n > 20 else 6
t = arr(n, 1, T)
total = sum(t)
d = [rng.randint(1, min(10**9, total)) for _ in range(n)]
p = [rng.randint(0, i) for i in range(n)]
if kind == "flat":
    p = [0] * n
if kind == "chain":
    p = list(range(n))
if kind == "forest":
    p = [0 if rng.random() < 0.4 else rng.randint(0, i) for i in range(n)]
if kind == "deep":
    p = [0 if i == 0 else (i if rng.random() < 0.8 else rng.randint(0, i)) for i in range(n)]
if kind == "trap":
    p = [0] * n
    for i in range(1, n, 2):
        p[i] = i
    for i in range(n):
        d[i] = min(10**9, total) if i % 2 == 0 else rng.randint(1, min(10**9, max(1, total // 4)))
if kind == "bottom":
    p = list(range(n))
    d = [min(10**9, total)] * n
    d[-1] = 1
if kind == "late":
    d = [10**9] * n
if kind == "early":
    d = [1] * n
if kind == "big":
    t = [10**6] * n
    d = [rng.randint(1, 1000) for _ in range(n)]
if kind == "star":
    p = [0] + [1] * (n - 1)
    d[0] = min(10**9, total)
print(n)
for row in zip(p, t, d):
    print(*row)
