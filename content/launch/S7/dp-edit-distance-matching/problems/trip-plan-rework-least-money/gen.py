import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed kind hi. Extra kinds aimed at near-miss solutions: cheap, shift, onewant, onehave, near.
kind, hi = A[1], A[2]

if kind in ("cheap", "shift", "onewant", "onehave", "near"):
    n = m = hi
    if kind == "cheap":
        f, a, b = 1, arr(n, 1, 10**6), arr(m, 1, 10**6)
    elif kind == "shift":
        f, a = 3, arr(n, 1, 10**6)
        b = a[1:] + arr(1, 1, 10**6)
    elif kind == "onewant":
        m, f = 1, 10**6
        a, b = arr(n, 1, 10**6), arr(m, 1, 10**6)
    elif kind == "onehave":
        n, f = 1, 10**6
        a, b = arr(n, 1, 10**6), arr(m, 1, 10**6)
    else:
        f, a, b = 7, arr(n, 1, 30), arr(m, 1, 30)
    print(n, m, f)
    print(*a)
    print(*b)
    sys.exit()

n = hi if kind == "big" else rng.randint(1, hi)
m = hi if kind == "big" else rng.randint(1, hi)
top = 20 if kind == "small" else 10**6
f = rng.randint(1, 15) if kind == "small" else rng.randint(1, 10**6)
if kind == "far":
    n, m, f = hi, hi, 10**6
    print(n, m, f)
    print(*arr(n, 1, 5))
    print(*arr(m, 999990, 10**6))
else:
    print(n, m, f)
    print(*arr(n, 1, top))
    print(*arr(m, 1, top))
