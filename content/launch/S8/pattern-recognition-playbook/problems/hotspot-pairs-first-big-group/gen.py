import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
print(n, m, k)
if kind == "chain":
    for i in range(1, m + 1):
        x = (i - 1) % (n - 1) + 1
        print(x, x + 1)
else:
    for _ in range(m):
        u = rng.randint(1, n)
        v = rng.randint(1, n - 1)
        print(u, v if v < u else v + 1)
