import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, v = A[1], A[2], A[3]
print(n, q)
print(*arr(n, 1, v))
for _ in range(q):
    a, b = rng.randint(1, v), rng.randint(1, v)
    print(min(a, b), max(a, b))
