import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, layers, wide, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, L = n, layers
        size = [4] + [wide] * (L - 1) + [6]
    elif kind == "flat":
        a, L = n, layers
        size = [wide] * L + [5]
    else:
        a, L = rng.randint(1, n), rng.randint(1, layers)
        size = [rng.randint(1, wide) for _ in range(L)] + [rng.randint(1 if rng.random() < 0.2 else 2, max(2, wide))]
    limit = rng.choice(["0.01", "0.5", "1", "2", "%.3f" % rng.uniform(0.2, 6), "1000"]) if kind != "full" else "%.2f" % rng.uniform(1, 4)
    out += ["%d %d %s" % (a, L, limit), " ".join(map(str, size))]

    def row(cols, spread):
        if kind == "whole":
            return " ".join(str(rng.randint(-2, 2)) for _ in range(cols))
        if kind == "far":
            return " ".join("%.3f" % rng.uniform(-30, 30) for _ in range(cols))
        return " ".join("%.3f" % rng.gauss(0, spread) for _ in range(cols))

    for _ in range(a):
        out.append(row(size[0], rng.choice([0.3, 1, 3])))
    for l in range(L):
        spread = (2 / size[l]) ** 0.5
        out += [row(size[l + 1], spread) for _ in range(size[l])] + [row(size[l + 1], 0.3)]
    out.append(" ".join(str(rng.randrange(size[-1])) for _ in range(a)))
print("\n".join(out))
