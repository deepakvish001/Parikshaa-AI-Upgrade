import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    d = rng.randint(0, A[2])
    c = rng.randint(0, d)
    a = rng.randint(0, 9)
    lo, hi = max(0, a + c - d), a + c
    b = rng.randint(lo, hi) if rng.random() < 0.85 else rng.randint(0, 9)
    print(a, b, c, d)
else:
    N = 500000
    if kind == "narrow":
        d = rng.randint(1, 4)
        c = rng.randint(0, d)
        a = N - rng.randint(0, 3)
        b = a + rng.randint(0, c) - (d - c if rng.random() < 0.3 else 0)
        b = max(0, min(N, b))
    elif kind == "mid":
        d = rng.randint(300, 2000)
        c = rng.randint(0, d)
        a = N - rng.randint(0, 3000)
        b = min(N, a + c - rng.randint(0, d))
    elif kind == "wide":
        d = 10**6 - rng.randint(0, 5)
        c = rng.randint(0, 3)
        a = N - rng.randint(0, 10)
        b = N - rng.randint(0, 10)
        b = min(b, a + c)
    else:
        d = c = rng.randint(100, 1000)
        a = N - c
        b = N
    print(a, max(0, b), c, d)
