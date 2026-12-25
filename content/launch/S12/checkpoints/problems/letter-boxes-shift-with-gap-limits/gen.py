import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, amax, wmax, gmax, kind = A[1], A[2], A[3], A[4], A[5]
a = [rng.randint(-amax, amax) for _ in range(n)]
w = [rng.randint(1, wmax) for _ in range(n)]
gaps = []
for _ in range(n - 1):
    x, y = rng.randint(0, gmax), rng.randint(0, gmax)
    gaps.append((min(x, y), max(x, y)))
if kind == "up":
    a.sort()
elif kind == "down":
    a.sort(reverse=True)
elif kind == "same":
    a = [a[0]] * n
elif kind == "exact":
    gaps = [(g[1], g[1]) for g in gaps]
elif kind == "free":
    gaps = [(0, gmax)] * (n - 1)
elif kind == "zero":
    gaps = [(0, 0)] * (n - 1)
elif kind == "fit":
    gaps = [(0, gmax)] * (n - 1)
    a = [-amax]
    for _ in range(n - 1):
        a.append(min(amax, a[-1] + rng.randint(0, gmax)))
elif kind == "heavy":
    w = [wmax if rng.random() < 0.1 else 1 for _ in range(n)]
elif kind == "ends":
    a = [amax if (i < n // 2) else -amax for i in range(n)]
    w = [wmax] * n
    gaps = [(gmax, gmax)] * (n - 1)
elif kind == "rise":
    step = max(1, 2 * amax // max(1, n))
    a = [min(amax, -amax + i * step) for i in range(n)]
    gaps = [(0, 0 if i % 2 else 1) for i in range(n - 1)]
print(n)
for x, y in zip(a, w):
    print(x, y)
for x, y in gaps:
    print(x, y)
