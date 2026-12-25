import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V, W = A[3], A[4]
def pair():
    a = rng.randint(-V, V)
    b = rng.randint(-V, V)
    return min(a, b), max(a, b)
if kind == "random":
    ps = [pair() for _ in range(n)]
elif kind == "fixed":
    t = [rng.randint(-V, V) for _ in range(n)]
    for i in range(n - 1, -1, -1):
        s = sum(t)
        if s == 0:
            break
        d = max(-V, min(V, t[i] - s))
        t[i] = d
    ps = [(v, v) for v in t]
elif kind == "far":
    h = n // 2
    ps = [(V // 2, V) if i < h else (-V, -(V // 2)) for i in range(n)]
elif kind == "farback":
    h = n // 2
    ps = [(-V, -(V // 2)) if i < h else (V // 2, V) for i in range(n)]
elif kind == "impossible":
    ps = [(1, V) for _ in range(n)]
elif kind == "wide":
    ps = [(-V, V) for _ in range(n)]
    ps[0] = (V, V)
    ps[-1] = (-V, -V)
elif kind == "zigzag":
    ps = [(V // 2, V) if i % 2 == 0 else (-V, -(V // 2)) for i in range(n)]
elif kind == "lean":
    ps = [(rng.randint(-V, 0), rng.randint(V // 2, V)) for _ in range(n)]
    for i in range(0, n, 3):
        ps[i] = (-V, -(V // 2))
else:
    ps = [(-V, -V // 2) if rng.random() < 0.3 else (0, V) for _ in range(n)]
print(n)
print(*[p[0] for p in ps])
print(*[p[1] for p in ps])
if n > 1:
    if kind in ("far", "farback", "zigzag", "wide"):
        print(*[W] * (n - 1))
    else:
        print(*arr(n - 1, 1, W))
