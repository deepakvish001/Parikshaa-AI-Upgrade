import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("random", "low", "flat"):
    top = {"random": 20, "low": 4, "flat": 1}[kind] if n <= 20 else 10**9
    xs = sorted(rng.sample(range(0, 3 * n if n <= 20 else 10**6 + 1), n))
    hs = [rng.randint(0, top) for _ in range(n)]
elif kind == "arc":
    xs = list(range(n))
    hs = [i * (n - 1 - i) for i in range(n)]
elif kind == "line":
    xs = [20 * i for i in range(n)]
    hs = [1000 + 7 * x for x in xs]
elif kind == "layers":
    # a few high corners, many poles just under them that show up when a corner goes
    xs = list(range(n))
    hs = [i * (n - 1 - i) // 4 for i in range(n)]
    for i in range(1, n - 1):
        if i % 2 == 0:
            hs[i] += rng.randint(0, 3)
elif kind == "tent":
    xs = list(range(n))
    hs = [rng.randint(0, 100) for _ in range(n)]
    hs[n // 2] = 10**9
elif kind == "bumps":
    xs = list(range(0, 2 * n, 2))
    hs = [(i * (n - 1 - i)) if i % 7 == 0 else max(0, i * (n - 1 - i) - rng.randint(20, 60)) for i in range(n)]
elif kind == "far":
    xs = [i * (10**6 // (n - 1)) for i in range(n)]
    hs = [10**9 - rng.randint(0, 3) for _ in range(n)]
elif kind == "twins":
    xs = list(range(n))
    half = [rng.randint(0, 6) for _ in range((n + 1) // 2)]
    hs = half + half[: n // 2][::-1]
print(n)
for a, b in zip(xs, hs):
    print(a, b)
