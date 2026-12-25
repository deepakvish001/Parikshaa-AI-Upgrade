import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind == "full" else rng.randint(1, size)
    hi_km = {"ties": 2, "same_km": 0, "full": 1000}.get(kind, 20)
    hi_back = {"ties": 2, "same_back": 0, "full": 700}.get(kind, 30)
    print(n)
    print(*arr(n, 0, hi_km))
    print(*arr(n, 0, hi_back))
