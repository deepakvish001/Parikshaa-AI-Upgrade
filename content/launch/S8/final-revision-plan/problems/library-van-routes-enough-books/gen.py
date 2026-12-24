import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, hi, days, most = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, m, q)
print(*arr(n, max(1, hi // 2), hi))
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, days))
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, min(most * hi, 10**14)))
