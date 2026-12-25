import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, k, V, kind = A[1], A[2], A[3], A[4], A[5]
print(n, m, k)
print(*(arr(n, 0, V) if kind != "zero" else [0] * n))
wave = max(1, m // 20)
for j in range(m):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    v = rng.randint(-V, V)
    if kind == "drain":
        l, r, v = 1, n, -V
    elif kind == "sink":
        v = -rng.randint(0, V)
    elif kind == "near":
        v = rng.choice([-1, -1, 0, 1]) * (1 if rng.random() < 0.9 else V)
    elif kind == "waves":
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(n - n // 20, n)
        v = abs(v) if j // wave % 2 else -abs(v)
    elif kind == "points":
        l = r = rng.randint(1, n)
    elif kind == "busy":
        v = rng.randint(-V // 2, V)
    print(l, r, v)
for _ in range(k):
    p = rng.randint(1, n)
    s, e = sorted((rng.randint(1, m), rng.randint(1, m)))
    if kind in ("drain", "waves") and m > 100:
        s, e = rng.randint(1, m // 50), rng.randint(m - m // 50, m)
    print(p, s, e)
