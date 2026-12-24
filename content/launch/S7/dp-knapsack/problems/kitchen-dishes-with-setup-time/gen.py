import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, M, smax, low, tmax = A[1], A[2], A[3], A[4], A[5]
print(n, M)
for _ in range(n):
    t = rng.randint(low, tmax)
    print(rng.randint(0, smax), t, rng.randint(1, 100000) if n > 20 else t * 2 + rng.randint(0, 5))
