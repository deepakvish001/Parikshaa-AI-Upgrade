import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, top = A[1], A[2], A[3], A[4]
print(n, m, q)
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, max(1, top // 2)))
