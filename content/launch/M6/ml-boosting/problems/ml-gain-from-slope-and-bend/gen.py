import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
big = kind in ("full", "groups")
for _ in range(t):
    m = n if big else rng.randint(1, n)
    k = d if big else rng.randint(1, d)
    if kind == "square":
        g = ["%d" % rng.randint(-4, 4) for _ in range(m)]
        h = ["1"] * m
        lam, gamma, low = rng.choice(["0", "1", "2.5"]), rng.choice(["0", "0", "0.5", "3"]), rng.choice(["0.5", "1", "2", "3"])
    elif kind == "chance":
        q = [rng.uniform(0.05, 0.95) for _ in range(m)]
        g = ["%.2f" % (v - rng.randint(0, 1)) for v in q]
        h = ["%.2f" % (v * (1 - v)) for v in q]
        lam, gamma, low = rng.choice(["0", "0.1", "1"]), rng.choice(["0", "0.05", "0.2"]), rng.choice(["0.01", "0.3", "0.5"])
    elif kind == "dear":
        g = ["%d" % rng.randint(-3, 3) for _ in range(m)]
        h = ["%.1f" % rng.uniform(0.1, 3) for _ in range(m)]
        lam, gamma, low = rng.choice(["0", "20"]), rng.choice(["1", "2", "4"]), rng.choice(["0.5", "4"])
    else:
        g = ["%.4f" % rng.gauss(0.2, 1.5) for _ in range(m)]
        h = ["%.4f" % rng.uniform(0.02, 2) for _ in range(m)]
        lam, gamma, low = "1.5", "0.3", "60"
    out += ["%d %d %s %s %s" % (m, k, lam, gamma, low), " ".join(g), " ".join(h)]
    shift = [rng.uniform(-0.8, 0.8) for _ in range(k)]
    for i in range(m):
        if kind == "full":
            row = ["%.3f" % (rng.uniform(-900, 900) + 300 * shift[j] * float(g[i])) for j in range(k)]
        elif kind == "groups":
            row = ["%d" % (rng.randint(0, 4) + (float(g[i]) > 1.5) * (j % 3)) for j in range(k)]
        elif kind == "square":
            row = ["%d" % rng.randint(0, 5) for _ in range(k)]
        else:
            row = ["%.1f" % rng.uniform(-2, 2) for _ in range(k)]
        out.append(" ".join(row))
print("\n".join(out))
