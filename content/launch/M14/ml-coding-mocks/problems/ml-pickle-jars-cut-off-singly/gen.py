import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    w = d if kind == "full" else rng.randint(1, d)
    kinds = rng.randint(3, 6) if kind == "full" else rng.randint(1, 4)
    cols = []
    for _ in range(w):
        if kind in ("full", "real", "single"):
            cols.append([rng.randint(0, 100000) / 100 for _ in range(m)])
        elif kind == "same":
            cols.append([float(rng.choice([4, 4, 4, 6])) for _ in range(m)])
        else:
            cols.append([rng.randint(0, 8) / 2 for _ in range(m)])
    if kind == "copy":
        cols = [cols[0]] * w
    y = [rng.randrange(kinds) for _ in range(m)]
    if kind in ("full", "single", "real"):
        y = [min(kinds - 1, int(cols[w - 1][i] * kinds / 1001)) if rng.random() < 0.6 else y[i] for i in range(m)]
    if kind == "single":
        low = min(range(m), key=lambda i: cols[0][i])
        y[low] = kinds - 1
    out.append("%d %d %d" % (m, w, kinds))
    out += [" ".join("%.2f" % c[i] for c in cols) for i in range(m)]
    out.append(" ".join(map(str, y)))
print("\n".join(out))
