import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, W, k, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, W, k)
print(*arr(n, lo, hi))
for _ in range(k):
    print(*rng.sample(range(1, n + 1), 2))
