import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, hi, pen, far = A[1], A[2], A[3], A[4]
print(n)
for _ in range(n):
    print(rng.randint(0, hi), rng.randint(0, pen), rng.randint(0, far))
