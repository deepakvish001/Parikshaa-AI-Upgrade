import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, q, top, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    a = rng.sample(range(1, top + 1), min(p, top))
    b = rng.sample(range(1, top + 1), min(q, top))
elif kind == "same":
    a = rng.sample(range(1, top + 1), min(p, top))
    b = a[:]
elif kind == "nested":
    a = rng.sample(range(1, top + 1), min(p, top))
    b = a[: max(1, len(a) // 2)]
elif kind == "one":
    a = [1]
    b = rng.sample(range(1, top + 1), min(q, top))
elif kind == "big":
    a = rng.sample(range(top // 2, top + 1), p)
    b = rng.sample(range(top // 2, top + 1), q)
elif kind == "middle":
    a = [1, rng.randint(2, top - 1), top]
    b = [2, rng.randint(3, top - 1), top]
    a = list(dict.fromkeys(a))
    b = list(dict.fromkeys(b))
print(n)
print(len(a), *a)
print(len(b), *b)
