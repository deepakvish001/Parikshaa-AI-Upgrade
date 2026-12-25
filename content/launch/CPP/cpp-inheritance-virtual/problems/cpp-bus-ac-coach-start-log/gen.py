import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    k = {"plain": 1, "ac": 2}.get(kind, rng.randint(1, 2))
    seats = {"low": 10, "high": 60}.get(kind, rng.randint(10, 60))
    row = [k, seats, 7 if kind == "same" else rng.randint(1, 999)]
    if k == 2:
        row.append(rng.randint(16, 30))
    print(*row)
