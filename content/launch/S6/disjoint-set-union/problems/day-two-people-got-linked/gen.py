import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
print(n, m, p)
for i in range(m):
    if kind == "chain" and i + 2 <= n:
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
top = min(n, m + 1) if kind == "chain" else n
for i in range(p):
    if kind == "chain":
        print(1, rng.randint(top // 2 + 1, top))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
