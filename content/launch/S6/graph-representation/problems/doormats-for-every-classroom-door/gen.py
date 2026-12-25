import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m = A[1], A[2]
print(n, m)
for _ in range(m):
    u, v = rng.sample(range(1, n + 1), 2)
    print(u, v)
