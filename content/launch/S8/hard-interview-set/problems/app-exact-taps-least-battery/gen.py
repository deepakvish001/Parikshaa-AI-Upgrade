import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

v, mode, kk = A[1], A[2], A[3]
es = []
if mode == "ring":
    es = [(i, i % v + 1, rng.randint(900000, 10**6)) for i in range(1, v + 1)]
    k = kk - (kk % v) + v - 1
elif mode == "dense":
    es = [(i, j, rng.randint(900000, 10**6)) for i in range(1, v + 1) for j in range(1, v + 1)]
    k = kk
else:
    m = rng.randint(v, 3 * v)
    es = [(rng.randint(1, v), rng.randint(1, v), rng.randint(1, 30)) for _ in range(m)]
    k = rng.randint(1, kk)
print(v, len(es), k)
for t in es:
    print(*t)
