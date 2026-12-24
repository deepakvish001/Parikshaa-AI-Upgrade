import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, hi = A[1], A[2], A[3]
moves = sorted(rng.sample(range(1, hi + 1), k))
print(n, k)
print(*moves)
