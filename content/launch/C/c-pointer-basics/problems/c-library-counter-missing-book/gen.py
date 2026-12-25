import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"small": 6, "dup": 3}.get(kind, 1000000)
ids = [rng.randint(0, top) for _ in range(n)]
cmax = {"zero": 0, "one": 1, "big": 1000}.get(kind, 3)
print(n, q)
print(*ids)
print(*[rng.randint(0, cmax) for _ in range(n)])
for _ in range(q):
    if kind == "last":
        print(ids[-1])
    elif kind == "miss" or rng.randint(1, 4) == 1:
        print(rng.randint(0, top))
    else:
        print(rng.choice(ids))
