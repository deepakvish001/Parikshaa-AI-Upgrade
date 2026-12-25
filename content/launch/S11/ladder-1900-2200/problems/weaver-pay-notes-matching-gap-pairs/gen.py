import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("zero", "zerobig"):
    k = 0
elif kind == "far":
    k = 10**9
else:
    k = rng.randint(1, 3)
print(n, q, k)
h = [rng.randint(0, 4) * max(1, k if kind == "far" else 1) for _ in range(n + 1)]
if kind == "zero":
    h = [0] * (n + 1) if rng.random() < 0.6 else [rng.randint(0, 2) for _ in range(n + 1)]
for i in range(q):
    if kind == "big":
        a = i % (n - 1) + 2
        print(a, 1, 0)
        continue
    if kind == "zerobig":
        a = i % (n - 1) + 2
        print(a if i % 2 else 1, 1 if i % 2 else a, 0)
        continue
    if kind == "steep":
        a = i % (n - 1) + 2
        print(a, a - 1, 10**9)
        continue
    a, b = rng.randint(1, n), rng.randint(1, n)
    d = max(-10**9, min(10**9, h[a] - h[b]))
    if kind != "clean" and rng.random() < 0.15:
        d = max(-10**9, min(10**9, d + rng.choice([-1, 1])))
    print(a, b, d)
