import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(rng.randint(0, 1000) if kind not in ("poor", "rich") else (0 if kind == "poor" else 1000), q)
for i in range(q):
    r = rng.randint(1, 10)
    op = 1 if r <= 3 else 2 if r <= 7 else 3
    if kind == "rich":
        op = 1 if i < q // 2 else rng.choice([2, 2, 3])
    if op == 3:
        x = {"small": rng.randint(0, 10), "rich": rng.choice([0, 500, 1000000]), "tight": 0}.get(kind, rng.randint(0, 1500))
    else:
        x = rng.randint(1, 10) if kind == "small" else 1000 if kind == "rich" else rng.randint(1, 1000)
    print(op, x)
