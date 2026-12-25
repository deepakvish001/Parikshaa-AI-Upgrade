import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"same": 1, "two": 2, "wide": 10**6}.get(kind, 4)
seats = [rng.randint(1, top) for _ in range(n)]
if kind == "block":
    seats = sorted(seats)
print(n, q)
print(*seats)
for i in range(q):
    op = "S" if kind in ("place", "wide", "drain") else "T" if kind == "same" else rng.choice("TS")
    if op == "T":
        print("T", rng.choice(seats) if seats and rng.randint(1, 4) > 1 else rng.randint(1, top))
    else:
        k = 1 if kind == "drain" else rng.choice([1, 2, rng.randint(1, n + 1), n, n + 1, 10**6])
        print("S", max(1, k))
