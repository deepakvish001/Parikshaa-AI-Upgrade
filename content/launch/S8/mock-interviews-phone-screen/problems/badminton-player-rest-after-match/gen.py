import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, low, high = A[1], A[2], A[3], A[4]
print(n)
print(*arr(n, max(1, top // 2), top))
print(*arr(n, low, high))
