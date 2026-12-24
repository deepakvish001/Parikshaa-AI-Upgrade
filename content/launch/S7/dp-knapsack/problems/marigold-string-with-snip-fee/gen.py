import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

L, m, c, top = A[1], A[2], A[3], A[4]
print(L, m, c)
print(*[rng.randint(1, top) * (k if L <= 20 else 1) for k in range(1, m + 1)])
