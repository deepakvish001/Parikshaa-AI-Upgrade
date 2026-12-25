import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kinds, big = A[1], A[2], A[3]
pool = [big - x for x in rng.sample(range(0, max(kinds * 3, 10)), kinds)] if big > 10**6 else list(range(1, kinds + 1))
print(n)
print(*[rng.choice(pool) for _ in range(n)])
