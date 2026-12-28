import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def matrix(d, size):
    rows = []
    for i in range(d):
        row = [rng.uniform(-0.5, 0.5) / d for _ in range(d)]
        row[i] = rng.choice([-1, 1]) * rng.uniform(0.6, 1.5)
        rows.append([v * size for v in row])
    rng.shuffle(rows)
    out = ["affine"] + [" ".join("%.5g" % v for v in row) for row in rows]
    return out + [" ".join("%.4g" % (rng.uniform(-1, 1) * size) for _ in range(d))]


def order(d):
    p = list(range(d))
    rng.shuffle(p)
    return ["permute " + " ".join(map(str, p))]


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "scale")
    m, dd, LL = (n, d, L) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, L))
    if kind == "turn":
        dd = max(3, dd)
    out.append("%d %d %d" % (m, dd, LL))
    for i in range(LL):
        if kind == "scale":
            out += matrix(dd, 1e-9 if i % 2 == 0 else 1e9)
        elif kind == "matrix":
            out += matrix(dd, rng.choice([0.2, 1, 3]))
        elif kind == "leaky":
            out += ["leaky %.3f" % rng.uniform(0.1, 3)] if i % 2 else matrix(dd, 1)
        elif kind == "turn":
            out += order(dd) if i % 2 else matrix(dd, 1)
        else:
            out += rng.choice([lambda: matrix(dd, 1), lambda: ["leaky %.3f" % rng.uniform(0.3, 2)], lambda: order(dd)])()
    for _ in range(m):
        out.append(" ".join("%.4f" % (rng.choice([-1, 1]) * rng.uniform(0.001, 3)) for _ in range(dd)))
print("\n".join(out))
