import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
B = 10**6
small = kind.startswith("s_")
def column(i, t):
    if kind in ("s_random", "random"):
        V = 9 if small else B
        return (rng.randint(-V, V), rng.randint(-V, V), rng.randint(0, V), rng.randint(0, V), rng.randint(0, V))
    if kind in ("s_wide_roads", "wide_roads"):
        V = 9 if small else B // 2
        return (rng.randint(-V, V), rng.randint(-V, V), 2 * V, 2 * V, 2 * V)
    if kind in ("s_thin", "thin"):
        V = 20 if small else B
        return (rng.randint(-V, V), rng.randint(-V, V), rng.randint(0, 2), rng.randint(0, 2), rng.randint(0, 2))
    if kind in ("s_sparse", "sparse"):
        V = 30 if small else B
        p = s = 0
        if rng.random() < 0.3:
            p = rng.choice((V, -V))
        if rng.random() < 0.3:
            s = rng.choice((V, -V))
        road = lambda: 0 if rng.random() < 0.15 else rng.randint(V // 2, V)
        return (p, s, road(), road(), road())
    if kind in ("s_cross", "cross"):
        V = 9 if small else B
        p = V if i % 2 else -V
        return (p, -p, rng.randint(0, 1), rng.randint(V // 3, V), rng.randint(V // 3, V))
    if kind == "full":
        p = B if i < max(1, n // 2) else -B
        return (p, p, B, B, B)
    if kind == "far":
        p = B if i == 0 else (-B if i == n - 1 else 0)
        return (p, p, B, B, B)
    if kind == "rich":
        return (B, B, B, B, B) if t == 0 else (rng.randint(B - 9, B), -B if rng.random() < 0.5 else B, B, B, B)
    if kind == "split":
        p = B if i % 2 else -B
        return (p, p, B, B, B)
    if kind == "zero":
        return (0, 0, 0, 0, 0)
print(n, q)
for i in range(n):
    print(*column(i, 0))
for t in range(q):
    i = rng.randrange(n)
    print(i + 1, *column(i, 1))
