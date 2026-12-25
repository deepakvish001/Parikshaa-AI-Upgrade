import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, big = A[1], A[2], A[3]
k = rng.randint(10**8, 10**9) if big else rng.randint(0, 30)
print(n, m, k)
for _ in range(n):
    print(*arr(m, 1, 10**6 if big else 99))
