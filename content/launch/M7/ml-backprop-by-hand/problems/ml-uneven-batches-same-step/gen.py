import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "ones"):
        a, b, c, e = n, d, h, k
    else:
        a, b, c, e = rng.randint(1, n), rng.randint(1, d), rng.randint(1, h), rng.randint(1, k)
    if kind == "ones":
        sizes = [1] * a
    elif kind == "equal":
        one, many = rng.randint(1, 4), rng.randint(1, 4)
        a, sizes = one * many, [one] * many
    else:
        sizes, left = [], a
        while left:
            s = rng.randint(1, max(1, left if rng.random() < 0.3 else left // 2))
            sizes.append(s)
            left -= s
        rng.shuffle(sizes)
    lam = rng.choice(["0", "0.1", "0.5", "%.3f" % rng.random()])
    out += ["%d %d %d %d %d %s" % (a, b, c, e, len(sizes), lam), " ".join(map(str, sizes))]

    def row(cols):
        if kind == "whole":
            return " ".join(str(rng.randint(-2, 2)) for _ in range(cols))
        if kind == "far":
            return " ".join("%.3f" % rng.uniform(-100, 100) for _ in range(cols))
        return " ".join("%.4f" % rng.gauss(0, 0.3 if kind in ("full", "ones") else 1) for _ in range(cols))

    def bias(cols):
        # one digit further than any product, so that no hidden score is 0 up to rounding
        if kind in ("whole",):
            return row(cols)
        return " ".join("%.9f" % (float(v) + (0.000000003 if v[0] == "-" else -0.000000003)) for v in row(cols).split())

    out += [row(b) for _ in range(a)] + [row(c) for _ in range(b)] + [bias(c)]
    out += [row(e) for _ in range(c)] + [row(e)]
    y = []
    for s in sizes:
        skip = 0 if kind == "equal" else rng.choice([0, 0.3, 0.6, 1])
        y += [-1 if rng.random() < skip else rng.randrange(e) for _ in range(s)]
    out.append(" ".join(map(str, y)))
print("\n".join(out))
