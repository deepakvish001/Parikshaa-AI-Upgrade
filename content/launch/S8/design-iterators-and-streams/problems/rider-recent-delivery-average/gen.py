import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, q, hi = A[1], A[2], A[3]
print(k, q)
print(*arr(q, max(1, hi // 2) if hi > 1000 else 1, hi))
