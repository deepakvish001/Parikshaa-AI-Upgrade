import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, K = A[1], A[2], A[3]
if kind == "random":
    lo = rng.randint(1, max(1, n // 2))
    hi = rng.randint(lo, n)
    V = 30 if n < 100 else 10**6
elif kind == "narrow":
    lo = rng.randint(1, max(1, n // 2))
    hi = lo
    V = 9
else:
    lo, hi, V = 1, n, 10**6
print(n, K, lo, hi)
print(*arr(n, 1, V))
print(*arr(n, 1, V))
