import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, md, mu = A[1], A[2], A[3]
print(n)
for _ in range(n):
    print(rng.randint(1, md), rng.randint(max(1, mu // 3), mu), rng.randint(1, 10**6 if n > 20 else 40))
