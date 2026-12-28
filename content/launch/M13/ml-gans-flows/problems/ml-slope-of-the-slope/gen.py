import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def row(k, r):
    return " ".join("%.3f" % rng.uniform(-r, r) for _ in range(k))


out = [str(t)]
for case in range(t):
    full = kind == "full"
    nn, dd, hh = (n, d, h) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, h))
    bend = kind if kind in ("tanh", "softplus") else rng.choice(["tanh", "softplus"])
    far = {"far": 1000, "full": 1}.get(kind, 2)
    r = 3 / (dd * hh) ** 0.5 if full else 1.5
    out.append("%d %d %d %.2f %s" % (nn, dd, hh, rng.choice([1, 10, 0.5]), bend))
    out += [row(dd, far) for _ in range(2 * nn)]
    out.append(" ".join("%.3f" % (rng.choice([0, 1]) if kind == "ends" else rng.random()) for _ in range(nn)))
    out += [row(hh, r) for _ in range(dd)]
    out.append(row(hh, 1))
    out.append(" ".join(["0"] * hh) if kind == "flat" and rng.random() < 0.5 else row(hh, 1.5))
print("\n".join(out))
