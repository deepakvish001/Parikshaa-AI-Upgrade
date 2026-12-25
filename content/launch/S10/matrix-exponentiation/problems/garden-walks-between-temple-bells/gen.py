import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kt, et, top, mt, kind = A[1], A[2], A[3], A[4], A[5]
k, e = rng.randint(1, kt), rng.randint(1, et)
n, m = rng.randint(0, top), rng.randint(1, mt)
paths = [(rng.randint(1, k), rng.randint(1, k), rng.randint(1, 5)) for _ in range(e)]
if kind == "ring":
    paths = [(u, u % k + 1, rng.randint(1, 5)) for u in range(1, k + 1)]
    paths += [(1, 1, rng.randint(1, 5))]
elif kind == "twins":
    one = (1, k, rng.randint(1, 3))
    paths = [one] * rng.randint(2, 4) + [(k, 1, rng.randint(1, 3))] * 2
elif kind == "tight":
    m = rng.randint(1, 4)
elif kind == "whole":
    m = rng.randint(1, max(1, mt))
    n = m * rng.randint(1, max(1, top // m))
elif kind == "nobell":
    m = top + rng.randint(1, 9)
elif kind == "ones":
    m = 1
elif kind == "max":
    k, e = kt, et
    paths = [(rng.randint(1, k), rng.randint(1, k), rng.randint(1, 5)) for _ in range(e)]
    n, m = top - rng.randint(0, 5), mt - rng.randint(0, 5)
elif kind == "many":
    k, e = kt, et
    paths = [(rng.randint(1, k), rng.randint(1, k), rng.randint(1, 5)) for _ in range(e)]
    n, m = top - rng.randint(0, 5), rng.randint(6, 12)
elif kind == "half":
    k, e = kt, et
    paths = [(rng.randint(1, k), rng.randint(1, k), rng.randint(1, 5)) for _ in range(e)]
    m = 10**18 // 2 + rng.randint(0, 99)
    n = top - rng.randint(0, 5)
print(k, len(paths), n, m)
for p in paths:
    print(*p)
