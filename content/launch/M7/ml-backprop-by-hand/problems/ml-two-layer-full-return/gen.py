import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c, e = n, d, h, k
    elif kind == "square":
        a = b = c = e = rng.randint(2, n)
    else:
        a, b, c, e = rng.randint(1, n), rng.randint(1, d), rng.randint(1, h), rng.randint(1, k)
    out.append("%d %d %d %d" % (a, b, c, e))

    def row(cols, first=False):
        if kind in ("zero", "square"):
            return " ".join(str(rng.choice([-1, 0, 0, 1, 2]) if first else rng.randint(-2, 2)) for _ in range(cols))
        if kind == "far":
            return " ".join("%.1f" % rng.uniform(-100, 100) for _ in range(cols))
        return " ".join("%.2f" % rng.gauss(0, 1 if kind == "mix" else 0.3) for _ in range(cols))

    def bias(cols):
        # one digit further than any product, so that no hidden score is 0 up to rounding
        if kind in ("zero", "square"):
            return row(cols)
        return " ".join("%.5f" % (float(v) + (0.00003 if v[0] == "-" else -0.00003)) for v in row(cols).split())

    out += [row(b, True) for _ in range(a)] + [row(c) for _ in range(b)] + [bias(c)]
    out += [row(e) for _ in range(c)] + [row(e)]
    out.append(" ".join(str(rng.randrange(e)) for _ in range(a)))
print("\n".join(out))
