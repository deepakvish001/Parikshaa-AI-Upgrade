import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, models, top, wide = A[1], A[2], A[3], A[4], A[5]
if wide:
    lo, hi = 1, 2 * top
else:
    lo, hi = sorted((rng.randint(2, 2 * top), rng.randint(2, 2 * top)))
print(n, m, lo, hi)
print(*arr(n, 1, models))
print(*arr(n, 1, top))
print(*arr(m, 1, models))
print(*arr(m, 1, top))
