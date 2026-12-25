import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = 9 if kind == "small" else 1000
print(q)
for _ in range(q):
    w = {"north": "N", "south": "S", "late": "L"}.get(kind, rng.choice("NSL"))
    p = 1000 if kind in ("north", "south", "late") else 0 if kind == "zero" else rng.randint(0, hi)
    print(w, p)
