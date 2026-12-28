import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
full = kind in ("full", "deep")
out = [str(t)]
for _ in range(t):
    m = n if full else rng.randint(1, n)
    q = min(m, 5000) if full else rng.randint(1, 8)
    d = 8 if kind == "full" else rng.randint(1, 3)
    top = 1000 if full else rng.choice([1, 3, 6, 1000])
    up = [int(rng.random() < (0.5 if kind != "all" else 1)) for _ in range(d)]
    if kind in ("walls", "deep") and d > 1:
        up[0], up[1] = 1, 0
    if kind == "free":
        up = [0] * d
    lam = 0 if kind == "ties" else rng.choice([0, 0.5, 1, 3])
    gamma = rng.choice([0, 0, 0.5, 5])
    depth = 6 if full else rng.randint(1, 5)
    out += ["%d %d %d %.1f %.1f %d" % (m, d, q, lam, gamma, depth), " ".join(map(str, up))]
    slope = [rng.randint(-2, 4) * (12 if kind != "ties" else 1) / top for _ in range(d)]
    for _ in range(m):
        row = [rng.randint(0, top) for _ in range(d)]
        v = sum(a * b for a, b in zip(slope, row)) + (rng.randint(-1, 1) if kind == "ties" else rng.gauss(0, 14))
        if kind in ("walls", "deep") and d > 1:
            v += 25 * (row[1] * 2 > top) * (1 if row[0] * 2 < top else -1)
        out.append("%s %d %d" % (" ".join(map(str, row)), max(-100, min(100, round(-v))), 1 if kind == "ties" else rng.randint(1, 5)))
    for _ in range(q):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)))
print("\n".join(out))
