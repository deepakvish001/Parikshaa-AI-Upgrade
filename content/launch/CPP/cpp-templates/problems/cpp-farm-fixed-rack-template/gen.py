import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
size = {1: 7, 2: 100, 3: 4}
print(q)
for _ in range(q):
    r = {"eggs": 1, "grain": 2, "cows": 3}.get(kind, rng.randint(1, 3))
    n = size[r]
    op = rng.choice(["put", "put", "put", "get", "sum", "best", "trial"])
    if op in ("sum", "best"):
        print(r, op)
        continue
    if kind == "edges":
        i = rng.choice([-1, 0, n - 1, n, -1000, 1000])
    elif rng.random() < 0.15:
        i = rng.randint(-3, n + 3)
    else:
        i = rng.choice([0, n - 1, rng.randrange(n)])
    if op == "get":
        print(r, op, i)
        continue
    if r == 3:
        x = "".join(rng.choice("abc") for _ in range(rng.randint(1, 6 if kind == "big" else 2)))
    else:
        lim = (10**6 if r == 1 else 10**12) if kind == "big" else 3
        x = rng.randint(-lim, 0 if kind == "neg" else lim)
    print(r, op, i, x)
