import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, g, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        nn, gg, dd = n, g, d
    else:
        nn, gg, dd = rng.randint(1, n), rng.randint(1, g), rng.randint(1, d)
    centres = [[rng.randint(300, 1500) for _ in range(dd)] for _ in range(gg)]
    m = [[0] * dd for _ in range(dd)]
    for i in range(dd):
        for j in range(i):
            top = max(1, 300 // dd)
            v = rng.randint(-top, top)
            if kind == "strong":
                v = rng.choice([-1, 1]) * top
            m[i][j] = m[j][i] = 0 if kind == "plain" else v
    for i in range(dd):
        m[i][i] = sum(abs(v) for v in m[i]) + (rng.randint(5, 20) if kind == "strong" else rng.randint(20, 200))
    if kind == "plain":
        for i in range(dd):
            m[i][i] = 100
    size, shirts = [], []
    for r in range(nn):
        s = rng.randrange(gg)
        if kind in ("tie", "plain"):
            gap = [10 * rng.choice([-1, 1]) for _ in range(dd)] if kind == "plain" else [rng.choice([-10, 0, 10]) for _ in range(dd)]
        else:
            gap = [int(max(-290, min(290, rng.gauss(0, 60)))) for _ in range(dd)]
        size.append(s)
        shirts.append([c + e for c, e in zip(centres[s], gap)])
    out.append("%d %d %d" % (nn, gg, dd))
    out += [" ".join("%.1f" % (v / 10) for v in r) for r in centres]
    out += [" ".join("%.2f" % (v / 100) for v in r) for r in m]
    out += [str(s) + " " + " ".join("%.1f" % (v / 10) for v in r) for s, r in zip(size, shirts)]
print("\n".join(out))
