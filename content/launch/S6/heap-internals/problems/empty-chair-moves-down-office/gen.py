import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, step = A[1], A[2]
years = [40] * n
for i in range(1, n):
    years[i] = max(1, years[(i - 1) // 2] - rng.randint(0, step))
print(n)
print(*years)
