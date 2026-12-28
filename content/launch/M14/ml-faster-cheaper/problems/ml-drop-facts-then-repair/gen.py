import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
big = kind in ("wide", "twins")
for _ in range(t):
    dd = d if big else rng.randint(1, d)
    nn = n if big else rng.randint(dd + 1, max(n, dd + 1))
    cut = dd - 5 if big else rng.randint(1, dd)
    scale = [rng.choice([1, 1, 3, 8]) for _ in range(dd)]
    w = [rng.randint(-4, 4) for _ in range(dd)]
    if kind == "exact":
        w = [v if rng.random() < 0.5 else 0 for v in w]
    out.append("%d %d %d" % (nn, dd, cut))
    for i in range(nn):
        if kind in ("whole", "exact"):
            row = [(3 if i == j else 0) if i < dd else rng.randint(-3, 3) for j in range(dd)]
        elif kind in ("twins", "alike"):
            base = [rng.gauss(0, 1) for _ in range(dd // 3 + 1)]
            row = [round(base[j // 3] + rng.gauss(0, 0.5), 2) for j in range(dd)]
            if i < dd:
                row[i] = round(row[i] + 3, 2)
        else:
            row = [round(max(-100, min(100, rng.gauss(0, s))), 2) for s in scale]
            if i < dd:
                row[i] = round(row[i] + 5, 2)
        y = sum(a * b for a, b in zip(w, row))
        if kind == "whole":
            y += rng.randint(-3, 3)
        elif kind != "exact":
            y += rng.gauss(0, 2)
        y = max(-500, min(500, y))
        out.append(" ".join("%g" % v for v in row) + " " + "%g" % round(y, 2))
print("\n".join(out))
