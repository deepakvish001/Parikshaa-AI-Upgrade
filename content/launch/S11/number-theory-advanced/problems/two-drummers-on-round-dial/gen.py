import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, hi = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = rng.randint(1, hi)
    m = rng.randint(1, hi)
    if kind == "big":
        n = hi - rng.randint(0, 1000)
        m = hi - rng.randint(0, 1000)
    a = rng.randint(0, m - 1)
    b = rng.randint(0, m - 1)
    if kind == "equal":
        b = a
    elif kind == "zero":
        if rng.random() < 0.5:
            a = 0
        else:
            b = 0
    elif kind == "shared":
        g = rng.randint(2, 12)
        base = rng.randint(1, max(1, hi // g))
        m = base * g
        a = rng.randrange(base) * g
        b = rng.randrange(base) * g
    elif kind == "opposite":
        b = (m - a) % m
    elif kind == "near":
        a = m - 1 - rng.randint(0, min(2, m - 1))
        b = m - 1 - rng.randint(0, min(2, m - 1))
    elif kind == "tinym":
        m = rng.randint(1, 4)
        a, b = rng.randrange(m), rng.randrange(m)
    print(n, m, a, b)
