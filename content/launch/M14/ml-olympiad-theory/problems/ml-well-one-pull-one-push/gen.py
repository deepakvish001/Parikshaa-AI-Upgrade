import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
f = lambda v: "%.3f" % v
for _ in range(t):
    big = kind in ("full", "far")
    m = n if big else rng.randint(1, n)
    k = q if big else rng.randint(1, q)
    base = rng.choice([-1, 1]) * rng.randint(900000, 999000) if kind == "far" else 0
    wide = {"far": 3, "full": 900000}.get(kind, rng.choice([5, 20]))
    low = 1 if kind in ("full", "far") else 0
    out.append("%d %d" % (m, k))
    out.append(" ".join(f(base + (rng.randint(-wide, wide) if kind == "tie" else rng.uniform(-wide, wide))) for _ in range(m)))
    w = [0] * m if kind == "zero" else [rng.randint(low, rng.choice([2, 9, 100])) for _ in range(m)]
    out.append(" ".join(map(str, w)))
    total = sum(w) + 1
    for _ in range(k):
        spot = (lambda s: rng.randint(-int(s), int(s))) if kind == "tie" else (lambda s: rng.uniform(-s, s))
        c = base + spot(wide)
        lam = 2 * total * rng.uniform(-1, 1) * wide * rng.choice([0.1, 0.5, 1])
        if kind == "push":
            lam = -abs(lam)
        if kind == "pull":
            lam = abs(lam)
        if kind in ("tie", "zero") and rng.random() < 0.3:
            lam = 0
        lam = max(-1e8, min(1e8, lam))
        lo, hi = sorted((base + spot(1.2 * wide if not big else wide), base + spot(1.2 * wide if not big else wide)))
        if rng.random() < 0.1:
            hi = lo
        out.append(" ".join(f(v) for v in (c, lam, lo, hi)))
print("\n".join(out))
