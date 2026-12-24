import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, hi = A[1], A[2]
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
