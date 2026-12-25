import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, rent, fee, hi = A[1], A[2], A[3], A[4]
print(n, rent, fee)
print(*arr(n, 1, hi))
