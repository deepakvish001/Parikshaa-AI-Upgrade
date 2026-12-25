import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, m, top = A[1], A[2], A[3], A[4]
a, b = arr(m, 1, top), arr(m, 1, top)
if kind == "one":
    p = [rng.randint(1, m)] * n
elif kind == "alt":
    x = arr(2, 1, m)
    p = [x[i % 2] for i in range(n)]
elif kind == "period":
    d = A[5]
    x = arr(d, 1, m)
    p = [x[i % d] for i in range(n)]
elif kind == "fib":
    # many borders of odd and even length
    u, v = [1], [1, min(2, m)]
    while len(v) < n:
        u, v = v, v + u
    p = v[:n]
elif kind == "ends":
    # the beginning is seen again at the end
    d = A[5]
    p = arr(n, 1, m)
    p[n - d :] = p[:d]
else:
    p = arr(n, 1, m)
if kind == "skew":
    # what is common in one box is rare in the other
    a = [1 if c % 2 else top for c in range(m)]
    b = a[::-1] if m % 2 == 0 else [top + 1 - w for w in a]
print(n, m)
print(*p)
print(*a)
print(*b)
