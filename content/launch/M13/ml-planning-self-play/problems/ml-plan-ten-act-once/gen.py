import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, H, I, N, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind in ("full", "wind")
for _ in range(t):
    s = T if full else rng.randint(1, T)
    h = H if full else rng.randint(1, H)
    r = I if full else rng.randint(1, I)
    n = N if full else rng.randint(1, N)
    e = max(1, n // 10) if full else rng.randint(1, n)
    if kind == "spread":
        n, r = max(3, n), I
        e = rng.randint(2, n - 1)
    grip = rng.choice([0, 0.5, 0.8, 0.93, 1])
    lam = rng.choice([0, 0.05, 0.3, 2])
    sd0 = rng.choice([0.3, 0.7, 1, 2])
    p = round(rng.uniform(-3, 3), 2)
    v = round(rng.uniform(-1, 1), 2)
    if full:
        grip, lam, sd0 = 0.9, 0.05, 0.7
    out.append("%d %d %d %d %d" % (s, h, r, n, e))
    out.append("%s %s %s %s %s" % (grip, lam, sd0, p, v))
    where, pace, track = p, 0.0, []
    for _ in range(s):
        pace = max(-1.5, min(1.5, pace + rng.uniform(-0.5, 0.6)))
        where = max(-99.0, min(99.0, where + pace))
        track.append("%.2f" % where)
    out.append(" ".join(track))
    size = {"wind": 1.0, "calm": 0.0}.get(kind, 0.4)
    out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(s)))
    for _ in range(r * n):
        out.append(" ".join("%.3f" % max(-5, min(5, rng.gauss(0, 1))) for _ in range(h)))
print("\n".join(out))
