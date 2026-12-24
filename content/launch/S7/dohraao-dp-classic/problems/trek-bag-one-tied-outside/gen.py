import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, W, T, hi, big = A[1], A[2], A[3], A[4], A[5]
print(n, W, T)
for _ in range(n):
    print(rng.randint(1, hi), rng.randint(1, big))
