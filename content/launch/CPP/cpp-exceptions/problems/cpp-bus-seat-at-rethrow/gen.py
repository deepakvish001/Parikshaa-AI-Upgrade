import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, q, kind = A[1], A[2], A[3]
rows = []
for i in range(r):
    n = 30 if kind == "wide" else rng.randint(1, 30 if r > 20 else 5)
    chars = {"broken": "#", "free": "."}.get(kind, ".x#")
    rows.append("".join(rng.choice(chars) for _ in range(n)))
print(r, q)
print("\n".join(rows))
for _ in range(q):
    k = 1 if kind in ("edge", "broken", "free", "wide", "far") else {"engine": 2, "shout": 3}.get(kind) or rng.choice([1, 1, 1, 2, 3])
    if k == 1:
        row = rng.randint(1, r)
        n = len(rows[row - 1])
        if kind == "edge":
            seat = rng.choice([0, 1, n, n + 1])
            row = rng.choice([row, row, 0, r + 1])
        elif kind == "far":
            seat = rng.choice([-1000000, 1000000, -1, 1])
            row = rng.choice([-1000000, 1000000, row])
        elif kind == "wide":
            seat = rng.randint(29, 31)
        elif kind in ("broken", "free"):
            seat = rng.randint(1, n)
        else:
            seat = rng.randint(-1, n + 2)
            row = rng.choice([row, row, row, -1, 0, r + 1])
        print(1, row, seat)
    else:
        print(k, rng.choice([0, 1000000, rng.randint(0, 1000000)]))
