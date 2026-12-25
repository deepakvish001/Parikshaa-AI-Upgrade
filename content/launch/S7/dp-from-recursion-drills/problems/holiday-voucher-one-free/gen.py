import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, b, v, hc, hj = A[1], A[2], A[3], A[4], A[5]
print(n, b, v)
for _ in range(n):
    print(rng.randint(1, hc), rng.randint(1, hj))
