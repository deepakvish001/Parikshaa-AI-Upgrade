import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, ntop, mtop = A[1], A[2], A[3], A[4]
out = [str(t)]
for c in range(t):
    full = kind in ("full", "wide")
    n = ntop if full else rng.randint(1, ntop)
    m = mtop if full else rng.randint(1, mtop)
    if kind == "steady":
        n, m = ntop, rng.randint(3, mtop)
    size = 2 if kind == "tie" else rng.choice([5, 40, 300])
    base = [rng.randint(3000, 9000) for _ in range(n)]
    shared = [rng.gauss(0, size) for _ in range(n)]
    rows = []
    for j in range(m):
        gain = rng.choice([0, 0, 0, 1, 2]) * size * 0.6
        noise = size * (rng.choice([0.1, 1, 4]) if kind in ("steady", "full", "wide") else 1)
        mix = 0.9 if kind == "together" else rng.choice([0, 0.5])
        if kind == "none":
            gain = 0
        if kind == "worse":
            gain = -size * rng.random() * 2
        rows.append([min(100000, max(0, b + round(gain + mix * s + (1 - mix) * rng.gauss(0, noise)))) for b, s in zip(base, shared)])
        if kind == "tie" and j and rng.random() < 0.4:
            rows[-1] = rng.sample(rows[rng.randrange(j)], n) if rng.random() < 0.3 else list(rows[rng.randrange(j)])
    out += ["%d %d" % (n, m), " ".join(map(str, base))] + [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
