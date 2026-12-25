import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind, top = A[1], A[2], A[3], A[4]
print(m, q)
print(*[rng.randint(1, top) for _ in range(m)])
for _ in range(q):
    op = rng.choice(["add", "many", "remove"])
    if kind == "adds":
        op = "add"
    elif kind == "many":
        op = "many"
    elif kind == "removes":
        op = rng.choice(["remove", "remove", "add"])
    roll = 1 if kind == "same" else rng.randint(1, top)
    if op == "many":
        k = 10 if kind == "many" else rng.randint(1, 10 if top > 20 else 4)
        print(op, k, *[roll if kind == "same" else rng.randint(1, top) for _ in range(k)])
    else:
        print(op, roll)
