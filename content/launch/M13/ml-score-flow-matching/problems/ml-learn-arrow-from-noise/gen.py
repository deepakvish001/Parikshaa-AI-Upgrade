import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, d, L, b, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
f = lambda row: " ".join("%.4f" % v for v in row)
for _ in range(t):
    full = kind in ("full", "loudfull")
    q, k, l, n = (m, d, L, b) if full else [rng.randint(1, v) for v in (m, d, L, b)]
    loud = kind in ("loud", "loudfull")
    sig = [round(rng.uniform(0.1, 3) if rng.random() < 0.7 else rng.uniform(0.05, 0.3), 2) for _ in range(l)]
    photos = [[rng.uniform(-2, 2) for _ in range(k)] for _ in range(q)]
    if kind == "same":
        photos = [photos[0]] * q
    out += ["%d %d %d %d" % (q, k, l, n), f(sig)] + [f(p) for p in photos]
    pick = [rng.randrange(q) for _ in range(n)]
    lev = [rng.randrange(l) if kind != "onelevel" else l - 1 for _ in range(n)]
    out += [" ".join(map(str, pick)), " ".join(map(str, lev))]
    E = [[rng.gauss(0, 1) * (40 if loud and rng.random() < 0.7 else 1) for _ in range(k)] for _ in range(n)]
    E = [[max(-100, min(100, e)) for e in row] for row in E]
    out += [f(row) for row in E]
    out += [f([max(-100, min(100, -0.8 * e / sig[g] + rng.gauss(0, 0.5))) for e in row]) for row, g in zip(E, lev)]
print("\n".join(out))
