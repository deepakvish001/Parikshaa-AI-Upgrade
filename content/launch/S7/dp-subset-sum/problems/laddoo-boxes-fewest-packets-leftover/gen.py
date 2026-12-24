import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, lo, hi = A[1], A[2], A[3], A[4]
a = arr(n, lo, hi)
if A[5] == "miss" and m > 1:
    a = [m * rng.randint(1, 1000) for _ in range(n)]
    r = rng.randint(1, m - 1)
else:
    r = rng.randint(0, m - 1)
print(n, m, r)
print(*a)
