import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
cap = rng.randint(max(1, top // 2), top)
print(n, cap, rng.randint(0, max(1, top // 2)))
print(*arr(n, 0, top))
