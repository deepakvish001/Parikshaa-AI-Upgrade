import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, longest, top = A[1], A[2], A[3], A[4]
print(n, T)
for _ in range(n):
    a, b = sorted(rng.sample(range(1, longest + 1), 2))
    p, q = sorted(rng.sample(range(max(1, top // 3), top + 1), 2))
    print(a, p, b, q)
