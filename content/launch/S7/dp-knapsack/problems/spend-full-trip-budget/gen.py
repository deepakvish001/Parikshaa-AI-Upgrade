import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, B, top = A[1], A[2], A[3]
print(n, B)
for _ in range(n):
    print(rng.randint(1, top), rng.randint(1, 10**6 if n > 20 else 20))
