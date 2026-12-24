import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, cap, top = A[1], A[2], A[3]
W = cap if n > 50 else rng.randint(max(1, cap // 2), cap)
V = cap if n > 50 else rng.randint(max(1, cap // 2), cap)
print(n, W, V)
for _ in range(n):
    print(rng.randint(1, top), rng.randint(1, top), rng.randint(1, 100 if n < 50 else 10**6))
