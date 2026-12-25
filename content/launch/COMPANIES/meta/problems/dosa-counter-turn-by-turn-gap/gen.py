import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
a = arr(n, 0, 4)
d = rng.randint(-4, 4)
if kind == "zero":
    d = 0
elif kind == "allzero":
    a = [0] * n
    d = 0
elif kind == "same":
    a = [3] * n
    d = rng.choice((0, 3))
elif kind == "neg":
    d = -rng.randint(1, 4)
elif kind == "none":
    d = 1000
elif kind == "whole":
    d = sum(x if i % 2 == 0 else -x for i, x in enumerate(a))
elif kind == "evenstart" and n > 1:
    d = sum(x if i % 2 == 0 else -x for i, x in enumerate(a[1:]))
elif kind == "bigplus":
    a = [10**6 if i % 2 == 0 else 0 for i in range(n)]
    d = 10**6 * (n // 4)
elif kind == "bigminus":
    a = [0 if i % 2 == 0 else 10**6 for i in range(n)]
    d = -10**6 * (n // 3)
elif kind == "bigall":
    a = [10**6 if i % 2 == 0 else 0 for i in range(n)]
    d = 10**6 * ((n + 1) // 2)
elif kind == "bigrandom":
    a = arr(n, 0, 10**6)
    d = 0
elif kind == "alt":
    a = [5 if i % 2 == 0 else 2 for i in range(n)]
    d = 3
print(n, d)
print(*a)
