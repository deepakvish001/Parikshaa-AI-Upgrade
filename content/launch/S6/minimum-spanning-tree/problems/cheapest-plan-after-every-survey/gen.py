import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q = A[1], A[2]
print(n, q)
for i in range(q):
    if A[4] and i < n - 1:
        u, v = rng.randint(1, i + 1), i + 2
    else:
        u, v = rng.sample(range(1, n + 1), 2)
    top = A[3]
    cost = max(1, top - i * (top // q)) if A[4] == 2 else rng.randint(1, top)
    print(u, v, cost)
