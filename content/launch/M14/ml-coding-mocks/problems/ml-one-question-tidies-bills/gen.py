import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    w = d if kind == "full" else rng.randint(1, d)
    big = kind in ("full", "real")
    if kind == "leaf":
        leaf = rng.randint(1, max(1, m // 2))
    else:
        leaf = rng.choice([1, 1, 2, 5]) if big else 1
    leaf = min(leaf, m)
    cols = []
    for _ in range(w):
        if big:
            cols.append([rng.randint(-100000, 100000) / 100 for _ in range(m)])
        elif kind == "same":
            cols.append([float(rng.choice([2, 2, 2, 3])) for _ in range(m)])
        else:
            cols.append([rng.randint(-4, 4) / 2 for _ in range(m)])
    if kind == "copy":
        cols = [cols[0]] * w
    y = []
    for i in range(m):
        if big:
            y.append(min(1000, max(0, int((700 if cols[w - 1][i] > 300 else 300) + rng.gauss(0, 90)))))
        elif kind == "same":
            y.append(rng.choice([0, 1000]))
        else:
            y.append(rng.randint(0, 4))
    out.append("%d %d %d" % (m, w, leaf))
    out += [" ".join("%.2f" % c[i] for c in cols) for i in range(m)]
    out.append(" ".join(map(str, y)))
print("\n".join(out))
