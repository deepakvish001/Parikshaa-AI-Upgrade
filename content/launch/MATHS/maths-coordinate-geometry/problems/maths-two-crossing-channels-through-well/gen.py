import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
wx, wy = rng.randint(-3, 3), rng.randint(-3, 3)
v = []
if kind == "small":
    while len(v) < n:
        d = (rng.randint(-4, 4), rng.randint(-4, 4))
        if d != (0, 0):
            v.append(d)
elif kind in ("cross", "tilted"):
    base = [(1, 0), (0, 1)] if kind == "cross" else [(2, 3), (-3, 2)]
    other = [(1, 1), (1, 1), (1, 1), (3, 1)]
    for _ in range(n):
        a, b = rng.choice(base) if rng.random() < 0.5 else rng.choice(other)
        t = rng.choice([-1, 1]) * rng.randint(1, 4 if n < 100 else 1000)
        v.append((a * t, b * t))
elif kind == "one":
    for _ in range(n):
        t = rng.choice([-1, 1]) * rng.randint(1, 1000)
        v.append((7 * t, -5 * t))
elif kind == "close":
    m = 999999000
    pool = [(m, m - 1), (m - 1, m - 2), (m + 1, m), (-(m - 1), m), (-(m - 2), m - 1)]
    v = [rng.choice(pool) for _ in range(n)]
    wx, wy = 0, 0
else:
    wx, wy = rng.randint(-big, big), rng.randint(-big, big)
    while len(v) < n:
        a, b = rng.randint(-big, big), rng.randint(-big, big)
        if (a, b) != (wx, wy):
            v.append((a - wx, b - wy))
print(n)
print(wx, wy)
for a, b in v:
    print(a + wx, b + wy)
