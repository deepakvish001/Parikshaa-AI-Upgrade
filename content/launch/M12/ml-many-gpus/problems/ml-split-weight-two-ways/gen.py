import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, f, o, k, kind = A


def row(size):
    return " ".join("%.2f" % (rng.randint(-500, 500) / 100) for _ in range(size))


out = [str(t)]
for _ in range(t):
    if kind.startswith("full"):
        nn, dd, ff, oo, kk = n, d, f, o, k
    else:
        nn, dd, ff, oo, kk = rng.randint(1, n), rng.randint(1, d), rng.randint(1, f), rng.randint(1, o), rng.randint(1, k)
    if kind == "square":
        dd = ff = oo = nn
    if kind in ("one", "fullone"):
        cuts = [0] * kk
        cuts[rng.randrange(kk)] = ff
    else:
        edge = sorted(rng.randint(0, ff) for _ in range(kk - 1))
        cuts = [b - a for a, b in zip([0] + edge, edge + [ff])]
    out.append("%d %d %d %d %d" % (nn, dd, ff, oo, kk))
    out += [" ".join(map(str, cuts)), row(ff), row(oo)]
    out += [row(dd) for _ in range(nn)] + [row(ff) for _ in range(dd)] + [row(oo) for _ in range(ff)]
print("\n".join(out))
