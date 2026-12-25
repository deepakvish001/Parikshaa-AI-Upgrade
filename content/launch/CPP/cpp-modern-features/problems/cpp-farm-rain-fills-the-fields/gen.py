import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"small": 10, "big": 1000000, "zero": 1, "full": 5, "dry": 20}.get(kind, 10)
print(n, q)
for i in range(n):
    cap = top if kind in ("big", "full") else rng.randint(0, top)
    w = cap if kind == "full" else 0 if kind == "dry" else rng.randint(0, cap)
    print("f%d" % i, w, cap)
lo, hi = -top, top
if kind == "full":
    lo = 0
if kind == "dry":
    hi = 0
print(*[rng.randint(lo, hi) for _ in range(q)])
