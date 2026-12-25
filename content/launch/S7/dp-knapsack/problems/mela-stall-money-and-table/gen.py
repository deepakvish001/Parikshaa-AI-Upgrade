import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, M, S, top = A[1], A[2], A[3], A[4]
print(n, M, S)
for _ in range(n):
    print(rng.randint(1, top), rng.randint(1, top), rng.randint(1, 10**6 if n > 20 else 30))
