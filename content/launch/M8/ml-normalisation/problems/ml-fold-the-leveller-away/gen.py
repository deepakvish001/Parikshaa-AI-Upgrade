import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, side, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def row(n, f):
    return " ".join("%.2f" % f() for _ in range(n))


for _ in range(t):
    if kind == "full":
        G, q, m, H, W = 4, top // 4, top // 4, side, side
    elif kind == "depth":
        G, q, m, H, W = top, 1, 1 if top > 256 else rng.choice([1, 2]), side, side
    else:
        G = 1 if kind == "one" else rng.randint(1, top)
        q, m, H, W = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, side), rng.randint(1, side)
    has_bias = rng.randint(0, 1)
    has_before = 0 if kind == "plain" else 1 if kind in ("full", "depth", "one") else rng.randint(0, 1)
    eps = rng.choice(["0.00001", "0.001", "0.1"])
    cin, cout = G * q, G * m
    out.append("%d %d %d %d %d %d %d %s" % (cin, cout, G, H, W, has_bias, has_before, eps))
    for _ in range(cout):
        out.append(row(q * H * W, lambda: rng.uniform(-1, 1)))
    if has_bias:
        out.append(row(cout, lambda: rng.uniform(-3, 3)))
    for c in ([cin] if has_before else []) + [cout]:
        out.append(row(c, lambda: rng.uniform(-3, 3)))
        out.append(row(c, lambda: rng.choice([0, 0.04, 1, 9]) if kind == "flat" else rng.uniform(0.1, 9)))
        out.append(row(c, lambda: rng.choice([0, -1, 1.5]) if kind == "flat" else rng.uniform(-2, 2)))
        out.append(row(c, lambda: rng.uniform(-2, 2)))
    for _ in range(cin):
        out.append(row(H * W, lambda: rng.uniform(-3, 3)))
print("\n".join(out))
