import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, B, mc = A[1], A[2], A[3], A[4]
top = 10**6 if n > 20 else 30
print(n, m, B)
for _ in range(n):
    print(rng.randint(1, mc), rng.randint(0, top // 3))
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, mc), rng.randint(1, top))
