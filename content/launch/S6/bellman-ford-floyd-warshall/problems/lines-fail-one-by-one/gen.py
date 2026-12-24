import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, top = A[1], A[2], A[3], A[4]
print(n, m, q)
for i in range(m):
    if i + 1 < n and rng.random() < 0.7:
        print(i + 1, i + 2, rng.randint(1, top))
    else:
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
print(*rng.sample(range(1, m + 1), q))
