import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
if len(A) > 3:
    K, L, R = n, -(10**14), 10**14
else:
    K = rng.randint(1, n)
    a, b = rng.randint(-2 * top, 2 * top), rng.randint(-2 * top, 2 * top)
    L, R = min(a, b), max(a, b)
print(n, K, L, R)
print(*arr(n, -top, top))
