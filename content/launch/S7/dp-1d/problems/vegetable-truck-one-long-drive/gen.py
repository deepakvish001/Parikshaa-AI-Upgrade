import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, high, shut = A[1], A[2], A[3], A[4], A[5]
print(n, min(k, n), min(max(m, k), n))
print(*[-1 if rng.randrange(100) < shut else rng.randint(0, high) for _ in range(n)])
