import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, cooks, m, cmax, kind = A[1], A[2], A[3], A[4], A[5]
print(w, cooks, m)
for i in range(w):
    c = cmax if kind in ("full", "bad") else rng.randint(0, cmax)
    lo, hi = {"bad": (-1000, -1), "pos": (1, 1000), "tiny": (-2, 2), "zero": (0, 0)}.get(kind, (-1000, 1000))
    if kind == "full":
        lo, hi = -20, 1000
    print(c, *[rng.randint(lo, hi) for _ in range(c)])
