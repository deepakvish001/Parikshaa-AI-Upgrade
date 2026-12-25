import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, hi = A[1], A[2], A[3]
print(n, k)
print(*arr(n, 1, hi))
print(*rng.sample(range(1, max(hi, k) + 1), k))
