import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, cmax, xmax = A[1], A[2], A[3], A[4]
print(n, q)
for _ in range(n):
    print(rng.randint(max(1, cmax // 2) if n > 1000 else 1, cmax), rng.randint(1, 10**6 if n > 100 else 9))
print(*[rng.randint(max(1, xmax // 2) if n > 1000 else 1, xmax) for _ in range(q)])
