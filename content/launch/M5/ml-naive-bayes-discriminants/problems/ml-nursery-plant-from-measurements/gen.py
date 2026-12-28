import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, D, m, K, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    k = K if full else rng.randint(1, K)
    nn = n if full else rng.randint(k, max(k, n))
    d = D if full else rng.randint(1, D)
    mm = m if full else rng.randint(1, m)
    floor = rng.choice([0.01, 0.1, 0.5, 1, 5]) if kind != "wide" else 0.01
    mid = [[rng.uniform(10, 40) for _ in range(d)] for _ in range(k)]
    if kind == "wide":
        mid = [[25.0] * d for _ in range(k)]
    wide = [[rng.choice([0, 0.3, 1, 4] if kind != "wide" else [1, 3, 8]) for _ in range(d)] for _ in range(k)]
    whole = kind == "whole"

    def row(c):
        r = [min(50.0, max(0.0, rng.gauss(mid[c][j], wide[c][j]))) for j in range(d)]
        return " ".join(("%d" % rng.randint(0, 3)) if whole else "%.2f" % v for v in r)

    ys = list(range(k)) + [rng.randrange(k) for _ in range(nn - k)]
    rng.shuffle(ys)
    out.append("%d %d %d %d %g" % (nn, d, k, mm, floor))
    out += ["%d %s" % (c, row(c)) for c in ys]
    for _ in range(mm):
        if kind == "mix" and rng.random() < 0.3:
            out.append(" ".join("%.2f" % rng.uniform(0, 50) for _ in range(d)))
        else:
            out.append(row(rng.randrange(k)))
print("\n".join(out))
