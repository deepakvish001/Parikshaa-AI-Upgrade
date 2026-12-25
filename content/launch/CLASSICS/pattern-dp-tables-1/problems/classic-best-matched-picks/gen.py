import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind, v = A[1], A[2], A[3], A[4]
a = arr(n, -v, v)
b = arr(m, -v, v)
if kind == "opposite":
    a = arr(n, -v, -1)
    b = arr(m, 1, v)
    if rng.random() < 0.5:
        a, b = [-x for x in a], [-x for x in b]
elif kind == "negative":
    a = arr(n, -v, -1)
    b = arr(m, -v, -1)
elif kind == "positive":
    a = arr(n, 1, v)
    b = arr(m, 1, v)
elif kind == "zeros":
    a = [rng.choice([0, 0, 0, -v, v]) for _ in range(n)]
    b = [rng.choice([0, 0, -v, v]) for _ in range(m)]
elif kind == "flat":
    a = [rng.choice([-v, v])] * n
    b = [rng.choice([-v, v])] * m
elif kind == "top":
    a = [v] * n
    b = [v] * m
elif kind == "bottom":
    a = [-v] * n
    b = [-v] * m
elif kind == "ends":
    a = [rng.choice([-v, v]) for _ in range(n)]
    b = [rng.choice([-v, v]) for _ in range(m)]
print(n, m)
print(*a)
print(*b)
