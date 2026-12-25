import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
pool = ["asha", "bilal", "chitra", "dev", "esha", "farid", "gita", "hari", "isha", "jai"]
print(n, q)
print(*[rng.choice(pool) for _ in range(n)])
for _ in range(q):
    op = {"looks": "look", "takes": "take", "front": "take"}.get(kind) or rng.choice(["look", "take"])
    if kind == "front":
        pos = 1
    elif kind == "past":
        pos = min(1000, n + rng.randint(0, 2))
    elif kind == "looks":
        pos = rng.randint(1, max(1, n))
    else:
        pos = rng.randint(1, max(1, min(n, 1000)))
    k = 10 if kind == "big" else rng.randint(1, 4)
    print(op, pos, k)
