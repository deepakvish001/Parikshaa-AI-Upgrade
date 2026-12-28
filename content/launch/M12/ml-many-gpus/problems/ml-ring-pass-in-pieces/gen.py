import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    kk = k if full else rng.randint(1, k)
    nn = n if full else rng.randint(1, n)
    if kind in ("one", "fullone"):
        sizes = [0] * kk
        sizes[rng.randrange(kk)] = nn
    elif kind == "even":
        nn = kk * rng.randint(1, max(1, n // kk))
        sizes = [nn // kk] * kk
    else:
        edge = sorted(rng.randint(0, nn) for _ in range(kk - 1))
        sizes = [b - a for a, b in zip([0] + edge, edge + [nn])]
    last = 2 * (kk - 1)
    s = last if kind in ("full", "fullone", "end") else min(last, kk - 1 + rng.randint(0, 1)) if kind in ("turn", "fullturn") else rng.randint(0, last)
    out.append("%d %d %d" % (kk, nn, s))
    out.append(" ".join(map(str, sizes)))
    for _ in range(kk):
        out.append(" ".join("%.2f" % (rng.randint(-100000, 100000) / 100) for _ in range(nn)))
print("\n".join(out))
