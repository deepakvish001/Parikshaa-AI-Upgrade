import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, B, c, r, top = A[1], A[2], A[3], A[4], A[5]
print(m, B, c, r)
print(*arr(m, max(1, top // 2), top))
