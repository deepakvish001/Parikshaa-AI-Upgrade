import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi = A[1], A[2]
print(n)
print(*arr(n, 0, 20 if n < 100 else 10**4))
print(*arr(n, 0, hi))
