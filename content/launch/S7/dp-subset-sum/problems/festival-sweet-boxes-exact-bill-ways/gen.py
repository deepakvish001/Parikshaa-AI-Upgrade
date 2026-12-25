import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, k, free = A[1], A[2], A[3], A[4]
p = [0 if rng.randint(1, 100) <= free else rng.randint(1, top) for _ in range(n)]
if k < 0:
    k = min(10**4, sum(x for x in p if rng.random() < 0.5))
print(n, k)
print(*p)
