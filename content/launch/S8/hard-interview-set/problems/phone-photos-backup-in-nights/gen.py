import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
print(n, rng.randint(1, n) if len(A) < 4 else A[3])
print(*arr(n, max(1, top // 2) if len(A) > 4 else 1, top))
