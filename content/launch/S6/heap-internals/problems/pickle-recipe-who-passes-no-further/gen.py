import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

limit, mode = A[1], A[2]
n = rng.randint(max(1, limit // 2), limit)
if mode == "root":
    k = 1
elif mode == "high":
    k = rng.randint(max(1, n // 16), n)
else:
    k = rng.randint(1, min(n, 30))
print(n, k)
