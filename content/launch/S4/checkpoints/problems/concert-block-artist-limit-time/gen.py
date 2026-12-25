import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, c, kinds, hi, limit, = A[1], A[2], A[3], A[4], A[5]
print(n, c, limit)
print(*[rng.randint(1, kinds) * 999983 % 1000000000 + 1 for _ in range(n)])
print(*arr(n, 1, hi))
