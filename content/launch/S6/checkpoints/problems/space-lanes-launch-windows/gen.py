import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "chain":
    print(n, n - 1)
    for i in range(n - 1, 0, -1):
        print(i, i + 1, rng.randint(1, 20), rng.randint(1, 20))
else:
    m, top, per = A[3], A[4], A[5]
    print(n, m)
    for _ in range(m):
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top), rng.randint(1, per))
