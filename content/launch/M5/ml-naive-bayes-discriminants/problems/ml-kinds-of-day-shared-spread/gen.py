import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        k, dd, a, q = K, d, n, m
    else:
        k, dd = rng.randint(1, K), rng.randint(1, d)
        a, q = k + dd + 3 + rng.randint(0, n), rng.randint(1, m)
    size = {"scale": 40.0, "far": 5.0}.get(kind, 3.0)
    base = 100.0 if kind == "far" else 0.0
    unit = [rng.choice([0.1, 1.0, 10.0]) if kind == "scale" else 1.0 for _ in range(dd)]
    centres = [[base + rng.gauss(0, 1) * size for _ in range(dd)] for _ in range(k)]
    mix = [[(1.0 if i == j else rng.uniform(-0.5, 0.5) if j < i and i - j < 4 else 0.0) for j in range(dd)] for i in range(dd)]

    def row(c):
        z = [rng.gauss(0, 1.5) for _ in range(dd)]
        r = [(c[i] + sum(mix[i][j] * z[j] for j in range(max(0, i - 3), i + 1))) * unit[i] for i in range(dd)]
        if kind == "whole":
            r = [float(round(v)) for v in r]
        return " ".join("%.4g" % v if kind == "whole" else "%.3f" % max(-1000.0, min(1000.0, v)) for v in r)

    kinds = list(range(k)) + [0 if kind == "rare" and rng.random() < 0.85 else rng.randrange(k) for _ in range(a - k)]
    rng.shuffle(kinds)
    out.append("%d %d %d %d" % (a, dd, k, q))
    out += [row(centres[c]) for c in kinds]
    out.append(" ".join(map(str, kinds)))
    for _ in range(q):
        u, v = rng.choice(centres), rng.choice(centres)
        f = rng.choice([0.0, 0.4, 0.5])
        out.append(row([p + f * (r - p) for p, r in zip(u, v)]))
print("\n".join(out))
