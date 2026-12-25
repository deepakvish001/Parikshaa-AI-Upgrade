import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = 100000 if kind in ("big", "max") else 5
if kind == "max":
    print(100000, 100000)
elif kind == "far":
    print(0, 100)
elif kind == "tie":
    print(3, 3)
else:
    print(rng.randint(0, hi), rng.randint(0, hi))
print(q)
if kind == "max":
    ws = [100000] * q
elif kind in ("same", "tie"):
    ws = [2] * q
elif kind == "one":
    ws = [1] * q
else:
    ws = [rng.randint(1, hi) for _ in range(q)]
print(*ws)
