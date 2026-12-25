import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, k = A[1], A[2], A[3]
print(r, c, k)
for i in range(r):
    print(*arr(c, 0, A[4]))
