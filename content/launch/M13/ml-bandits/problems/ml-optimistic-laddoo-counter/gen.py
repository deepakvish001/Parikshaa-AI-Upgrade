import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, cases, k, T, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(cases)]
for _ in range(cases):
    a, r = (k, T) if kind in ("full", "late") else (rng.randint(1, k), rng.randint(1, T))
    c = rng.choice([0, 0.5, 1, 2, 3.25, 6, 20])
    rows = []
    good = rng.randrange(a)
    for i in range(a):
        mid = rng.uniform(2, 8)
        if kind == "tie":
            row = [rng.choice([3, 4]) for _ in range(r)]
        elif kind == "flat":
            row = [5] * r
        elif kind == "drop":
            row = [10 if j < rng.randint(1, 3) else 0 for j in range(r)]
        elif kind == "late":
            row = [(rng.randint(0, 2) if j < 3 else rng.randint(8, 10)) if i == good else rng.randint(3, 7) for j in range(r)]
        else:
            row = [min(10, max(0, round(rng.gauss(mid, 2)))) for _ in range(r)]
        rows.append(" ".join(map(str, row)))
    if kind == "tie":
        c = rng.choice([0, 0, 1])
    if kind in ("full", "late"):
        c = rng.choice([1.5, 2, 3])
    out.append("%d %d %.2f" % (a, r, c))
    out += rows
print("\n".join(out))
