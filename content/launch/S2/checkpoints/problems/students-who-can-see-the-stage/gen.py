import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, smax = A[1], A[2], A[3]
p = rng.randint(0, n)
h = arr(n, 1, hi)
if len(A) > 4:
    h.sort()
print(n, p, rng.randint(0, smax))
print(*h)
