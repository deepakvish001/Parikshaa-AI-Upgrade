import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, L, hi = A[1], A[2], A[3], A[4]
L = min(L, n)
print(n, k, L)
print(*arr(n, 0, hi))
