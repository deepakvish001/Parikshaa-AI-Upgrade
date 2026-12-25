import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, q, top, kind = A[1], A[2], A[3], A[4], A[5]
print(n, t, q)
for i in range(1, t + 1):
    v = rng.randint(0, top)
    if kind == "single":
        l = r = rng.randint(1, n)
    elif kind == "comb":
        # many small pieces, then one command over all of them
        g = max(2, int(t ** 0.5))
        if i % g == 0:
            l, r = 1, n
        else:
            l = rng.randint(1, n)
            r = min(n, l + rng.randint(0, max(1, n // g // 2)))
    elif kind == "stairs":
        l = min(n, 1 + (i - 1) * max(1, n // t))
        r = n
    elif kind == "teeth":
        # every other section, so the number of pieces stays as large as possible
        step = max(2, n // t)
        l = r = min(n, 1 + (i * step) % n)
        v = top - (i % 2)
    elif kind == "whole":
        l, r, v = 1, n, top
    elif kind == "tail":
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        r = n if rng.random() < 0.5 else r
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if rng.random() < 0.15:
            v = 0
    print(l, r, v)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    a, b = sorted((rng.randint(1, t), rng.randint(1, t)))
    p = rng.random()
    if p < 0.1:
        l, r = 1, n
    elif p < 0.2:
        a, b = 1, t
    elif p < 0.3:
        a = b
    elif p < 0.4:
        l = r
    elif p < 0.45:
        l, r, a, b = 1, n, 1, t
    print(l, r, a, b)
