import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def share(parts, low):
    if kind == "sure" and low == 0:
        row = [0] * parts
        row[rng.randrange(parts)] = 10000
        return row
    raw = [rng.random() ** (6 if kind == "rare" else 1) + 1e-9 for _ in range(parts)]
    left = 10000 - low * parts
    row = [low + int(left * x / sum(raw)) for x in raw]
    row[rng.randrange(parts)] += 10000 - sum(row)
    return row


out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "rare") else rng.randint(2, n)
    cc = c if kind in ("full", "rare") else rng.randint(1, c)
    kk = k if kind in ("full", "rare") else rng.randint(1, k)
    old = [share(kk, 100) for _ in range(cc)]
    new = [share(kk, 0) for _ in range(cc)]
    worth = [[rng.uniform(5, 700) for _ in range(kk)] for _ in range(cc)]
    out.append("%d %d %d" % (m, cc, kk))
    out += [" ".join("%.4f" % (v / 10000) for v in row) for row in new]
    for _ in range(m):
        who = rng.randrange(cc)
        what = rng.choices(range(kk), weights=old[who])[0]
        cash = min(1000.0, max(0.0, rng.gauss(worth[who][what], 40))) if rng.random() < 0.8 else 0.0
        out.append("%d %d %.4f %.1f" % (who, what, old[who][what] / 10000, cash))
print("\n".join(out))
