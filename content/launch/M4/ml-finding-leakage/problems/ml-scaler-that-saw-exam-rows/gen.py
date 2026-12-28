import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c = n, m, d
    else:
        a, b, c = rng.randint(1, n), rng.randint(1, m), rng.randint(1, d)
    cols = []
    for _ in range(c):
        way = rng.choice(["wide", "small", "same", "far", "low", "newsame"]) if kind != "same" else rng.choice(["same", "allsame", "newsame"])
        fixed = rng.choice([0.1, 0.7, 1.1, 2.3, 33.3, -0.3, 5.0, 0.0])
        mid = rng.randint(-300, 300)
        old = [rng.uniform(-900, 900) if way == "wide" else rng.randint(-3, 3) if way == "small" else mid + rng.gauss(0, 20) for _ in range(a)]
        new = [rng.uniform(-900, 900) if way == "wide" else rng.randint(-3, 3) if way == "small" else mid + rng.gauss(0, 20) for _ in range(b)]
        if way == "far":
            new = [v + 400 for v in new]
        if way == "low":
            new = [v - 400 for v in new]
        if way in ("same", "allsame"):
            old = [fixed] * a
        if way == "allsame":
            new = [fixed] * b
        if way == "newsame":
            new = [fixed] * b
        cols.append(old + new)
    out.append("%d %d %d" % (a, b, c))
    for i in range(a + b):
        out.append(" ".join("%.2f" % min(1000, max(-1000, col[i])) for col in cols))
print("\n".join(out))
